// src/webgl/index.ts
var e = class {
	world;
	body;
	includeNormals;
	ringSize;
	slots = [];
	allocatedVertCount = 0;
	latestPositions;
	latestNormals;
	submittedSeqId = 0;
	completedSeqId = 0;
	lastConsumedSeqId = 0;
	inFlight = !1;
	disposed = !1;
	constructor(e, t) {
		this.world = e.world, this.body = e.body, this.includeNormals = e.includeNormals ?? !0, this.ringSize = Math.max(2, Math.min(4, e.ringSize ?? 3)), this.latestPositions = new Float32Array(this.body.vertexCount * 3), this.latestNormals = this.includeNormals ? new Float32Array(this.body.vertexCount * 3) : null, this.world._registerReadbackStreamConsumer?.(this.body, t);
	}
	ensureRingAllocated(e, t) {
		if (this.slots.length > 0 && this.allocatedVertCount === this.body.vertexCount) return;
		this.destroySlots(), this.allocatedVertCount = this.body.vertexCount;
		let n = Math.max(16, t + 3 & -4);
		for (let t = 0; t < this.ringSize; t++) {
			let r = e.createBuffer({
				label: `nedo-webgl-ring-pos-${t}`,
				size: n,
				usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
			}), i = this.includeNormals ? e.createBuffer({
				label: `nedo-webgl-ring-norm-${t}`,
				size: n,
				usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
			}) : null;
			this.slots.push({
				posBuf: r,
				normBuf: i,
				state: "idle",
				seqId: 0
			});
		}
	}
	scheduleReadback(e) {
		if (this.disposed || this.inFlight || !this.world.device || this.body.isDisposed) return !1;
		let t = this.body.getPositionBufferView(), n = this.includeNormals ? this.body.getNormalBufferView() : null;
		this.ensureRingAllocated(this.world.device, t.byteLength);
		let r;
		for (let e = 0; e < this.slots.length; e++) if (this.slots[e].state === "idle") {
			r = this.slots[e];
			break;
		}
		if (!r) return !1;
		let i = ++this.submittedSeqId;
		r.state = "pending", r.seqId = i, this.inFlight = !0;
		let a = e ?? this.world.device.createCommandEncoder({ label: "nedo-webgl-readback" });
		a.copyBufferToBuffer(t.buffer, t.byteOffset, r.posBuf, 0, t.byteLength), n && r.normBuf && a.copyBufferToBuffer(n.buffer, n.byteOffset, r.normBuf, 0, n.byteLength), e || this.world.device.queue.submit([a.finish()]);
		let o = r, s = t.byteLength, c = n ? n.byteLength : 0, l = !!(n && o.normBuf), u = () => {
			if (this.disposed) {
				o.posBuf.destroy(), o.normBuf?.destroy(), o.state = "idle", this.inFlight = !1;
				return;
			}
			let e = [o.posBuf.mapAsync(GPUMapMode.READ, 0, s)];
			l && o.normBuf && e.push(o.normBuf.mapAsync(GPUMapMode.READ, 0, c)), Promise.all(e).then(() => {
				if (this.disposed) {
					o.posBuf.unmap(), o.normBuf?.unmap(), o.posBuf.destroy(), o.normBuf?.destroy(), o.state = "idle", this.inFlight = !1;
					return;
				}
				let e = new Float32Array(o.posBuf.getMappedRange(0, s));
				if (this.latestPositions.set(e), o.posBuf.unmap(), l && o.normBuf && this.latestNormals) {
					let e = new Float32Array(o.normBuf.getMappedRange(0, c));
					this.latestNormals.set(e), o.normBuf.unmap();
				}
				i > this.completedSeqId && (this.completedSeqId = i), o.state = "idle", this.inFlight = !1;
			}).catch(() => {
				this.disposed && (o.posBuf.destroy(), o.normBuf?.destroy()), o.state = "idle", this.inFlight = !1;
			});
		};
		return e ? queueMicrotask(u) : u(), !0;
	}
	consumeLatest(e, t) {
		return this.completedSeqId <= this.lastConsumedSeqId ? !1 : (e.set(this.latestPositions), t && this.latestNormals && t.set(this.latestNormals), this.lastConsumedSeqId = this.completedSeqId, !0);
	}
	getLatestPositionsView() {
		return this.latestPositions;
	}
	getLatestNormalsView() {
		return this.latestNormals;
	}
	getStats() {
		return {
			completedSeqId: this.completedSeqId,
			submittedSeqId: this.submittedSeqId,
			inFlight: this.inFlight,
			ringSize: this.ringSize
		};
	}
	destroySlots() {
		for (let e of this.slots) e.state !== "pending" && (e.posBuf.destroy(), e.normBuf?.destroy());
		this.slots = [];
	}
	dispose() {
		this.disposed || (this.disposed = !0, this.world._unregisterReadbackStreamConsumer?.(this.body), this.destroySlots());
	}
};
function t(t) {
	return new e(t);
}
export { e as AsyncReadbackBridge, t as createWebGLReadbackBridge };

//# sourceMappingURL=index.js.map