// Local distribution modification: fetch compact weights instead of embedding
// all cloth/rigid model binaries as base64 in the JavaScript module.
// Original library and weights: nedo-web-sim 0.6.1 (Apache-2.0; see NOTICE).
export const CLOTH_WEIGHTS_FP16_URL = new URL('../../assets/weights/nedo-2026-12-05.fp16.nedw', import.meta.url);
export const CLOTH_WEIGHTS_FP32_URL = new URL('../../assets/weights/nedo-2026-12-05.fp32.nedw', import.meta.url);
export async function loadDefaultWeights(precision = 'fp32') {
  const response = await fetch(precision === 'fp16' ? CLOTH_WEIGHTS_FP16_URL : CLOTH_WEIGHTS_FP32_URL);
  if (!response.ok) throw new Error('Could not load local NeDO cloth weights');
  const { parseNedoWeights } = await import('../index.js');
  return parseNedoWeights(await response.arrayBuffer());
}
export async function loadRigidWeights() {
  throw new Error('Rigid bodies are not included in this cloth-only distribution');
}
