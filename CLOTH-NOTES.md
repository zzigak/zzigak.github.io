# Cloth solver

The portrait prefers the local **NeDO WebGPU** runtime (`nedo-web-sim` 0.6.1).
`js/cloth-nedo.js` adapts its learned optimizer and self-contact solver to the
existing WebGL renderer. If WebGPU is missing, initialization fails, or the device
is lost, the independent XPBD implementation remains the fallback. These are
different solvers, rather than an XPBD approximation presented as NeDO.

## WebGPU backend

The runtime, trained cloth weights, Apache-2.0 license, and NOTICE are vendored in
`js/vendor/nedo-web-sim-0.6.1/`. `UPSTREAM.json` records npm integrity, original
file hashes, and the local distribution change: binary cloth weights are fetched
from this site instead of importing the package's much larger inline bundle of
cloth and rigid models. No CDN, Three.js, remote simulation service, or blog
texture is used. The image is the selected local portrait.

The 25 × 21 vertex sheet spans 0.75 × 0.75 metres. A 0.25 conversion maps the
renderer's layout units to SI units. NeDO runs implicit substeps at 1/300 second,
with five optimizer iterations and a maximum of six substeps per submission.
DAT and self-contact remain enabled with `refreshMode: 'dat-exact'`; contact
thickness is 2 mm. Material uses the cotton preset with bending `edgeKe=0.0003`
N m and strain damping 0.0015 s. Bending was raised from 0.0001 after the first
preview proved too crumpled. A force-capped patch grab uses a soft spring. Its radius is 1.75 mesh spacings,
so lifting distributes across a wider patch instead of pinching one vertex.

The WebGL bridge reads positions asynchronously. Animation never awaits GPU
readback; it consumes the latest complete snapshot and keeps at most one
compute/readback batch in flight. A slower GPU therefore drops excess catch-up
time instead of accumulating old pointer targets. Reset replaces the readback
bridge so a stale folded snapshot cannot overwrite the flat photo. Settled bodies
sleep, and offscreen/hidden animation is suspended. Performance depends on GPU,
browser, and fold complexity; CPU encoding time alone is not the full frame time.

Device loss hands the last finite displayed shape back to XPBD with zeroed
velocity. A failed initialization leaves the initially interactive CPU photo in
place. With no WebGL the static portrait remains visible. Peef is disabled and
creates no second solver.

For local inspection, `?cloth-debug` exposes backend, current geometry, GPU
statistics, async diagnostics, and a device-loss test hook. The canvas's
`data-backend` is `nedo-webgpu` or `cpu-xpbd`. Add `&cloth-backend=cpu` to force the
fallback. The debug `stepAsync(n)` drains GPU batches; synchronous `step(n)` is
only for CPU tests.

Algorithm references:

- [XPBD: Position-Based Simulation of Compliant Constrained Dynamics](https://matthias-research.github.io/pages/publications/XPBD.pdf), Macklin, Müller, and Chentanez (2016).
- [Small Steps in Physics Simulation](https://matthias-research.github.io/pages/publications/smallsteps.pdf), Macklin et al. (2019).
- [Cloth Simulation, Ten Minute Physics](https://matthias-research.github.io/pages/tenMinutePhysics/14-cloth.html), Matthias Müller. The lightweight bending model constrains the opposite vertices of adjacent triangles.
- [Neural Deformable Optimizer](https://zhoujingyu.com/nedo/), Zhou et al. The blog's solver minimizes incremental potential and interleaves penetration truncation with its learned iterations.

## CPU fallback model and stepping

`js/cloth-model.js` owns the physical state independently of the renderer: positions,
velocities, inverse masses, rest lengths, constraints, and the grip. Uniform point
masses and discrete stretch/shear springs approximate a woven sheet. Bending uses
the compliant opposite-vertex distance approximation, rather than a full shell
constitutive model or dihedral energy.

The fallback portrait uses bending compliance 6e-4 (twice the original 3e-4), while
its stretch/shear compliance stays the same. This reduces resistance to folding
without making the photo stretchy. `tests/cloth-softness.cjs` compares the actual
relaxation of a curved sheet, in addition to the repeated-fold stability test.
Peef retains the original material. It is currently disabled, including the
keyboard sequence, by data-peef-enabled="false" on the root element. No Peef
solver is initialized while this switch is off.

A visual interval is 1/60 second and uses 16 substeps. Each has two coupled
elasticity/contact iterations. Elasticity uses the XPBD update

    alphaTilde = compliance / dt²
    deltaLambda = (-C - alphaTilde * lambda) / (sum(w * |grad C|²) + alphaTilde)
    x += w * grad(C) * deltaLambda

Multipliers reset per substep and accumulate across that substep's iterations.
The grip is also a compliant constraint, with a finite target movement speed.
Velocities are reconstructed after solving. Axial strain-rate damping preserves
rigid translation and transverse folding; floor friction uses a Coulomb impulse.
Only the floor is a physical boundary. The canvas edges do not confine particles.
The portrait renders on a transparent viewport layer anchored initially to the
square photo's layout box. Cloth remains visible and can be grabbed outside that
box. Hit testing only captures the actual cloth, leaving underlying page controls
available through the transparent area. Scroll and resize update the anchor and
projection without changing the physical state. The screen edges are the final
rendering bounds; the hidden Peef scene retains its separate lower-page canvas.

The animation clock accumulates elapsed time into fixed intervals, caps catch-up
after a delay, and drops accumulated time across offscreen/hidden periods.

## CPU contact and numerical limits

`js/cloth-contact.js` uses swept bounds, vertex/triangle proximity, edge/edge
proximity, and crossing tests. It supplies mass-weighted hard-contact projections
with finite thickness. Contacts are refreshed during the small substeps and
solved together with elasticity. Distant, stale feature contacts are released;
individual corrections are bounded by mesh spacing.

A coupled-step trust region/backtracking safeguard limits excessive displacement
and gross strain. It retains the previous shape and never resets to a flat photo.
The regression also checks that the grip stays responsive after repeated folds.

The CPU fallback is an interactive, low-resolution cloth approximation. The crossing search
and iterative contact solver do not provide NeDO's or IPC's intersection-free
guarantees under arbitrary motion. A successful regression is evidence for those
test sequences, not proof of general collision freedom.

## Regression

The previous solver left a tail of contact projections after its stretch solve.
Repeated folding produced a 2.364x edge-length ratio by the tenth corner-drag
cycle. Tightening a global strain clamp alone can freeze the sheet; the replacement
instead couples the constraints, uses smaller steps, updates velocities, and tests
continued grip movement.

Run:

    node tests/cloth-contact.cjs
    node tests/cloth-model.cjs
    node tests/cloth-softness.cjs

The model regression exercises physical free fall, rigid translation outside the
photo viewport, 24 repeated corner-drag/reversal cycles from flat/folded starting
poses, release, continued grip response, and changes of image aspect ratio.

The browser regression requires a locally installed `playwright-core` and Chrome:

    CLOTH_PLAYWRIGHT_MODULE=/path/to/playwright-core node tests/cloth-webgpu.cjs

Set `CHROME_PATH` for another Chrome installation and `CLOTH_URL` for a different
local server. It exercises the actual WebGPU backend: repeated folds, finite
positions and strain bounds, collision buffer diagnostics, rendering and grabbing
outside the original square, reset during readback, click-through, theme/photo
changes, mobile layout, hidden Peef, venue labels, device loss, and missing WebGPU.
All requests in the GPU test must stay on the local origin.
