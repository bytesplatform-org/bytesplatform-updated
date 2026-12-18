import * as THREE from 'three';

// The braided root at the centre of Featured Work: three pearl strands, each
// with fine ribs, a silver wire and a blue filament. Thirty tubes, about 150k
// vertices, so it is built in a worker (braidGeometry.worker.js) and only
// handed to the scene as buffers. Nothing here touches the DOM or WebGL.

// The braid's vertical extent. Portrait screens widen the FOV to keep a card
// in frame (see updateCameraFov) and the closing parallax looks further down,
// so it runs well past the camera's travel (y 8.9 → 3.75) at both ends.
const ROOT_BOTTOM_Y = -34;
const ROOT_TOP_Y = 30;
const ROOT_STEP = 0.2;
const ROOT_POINTS = Math.round((ROOT_TOP_Y - ROOT_BOTTOM_Y) / ROOT_STEP) + 1;
// Tube segments per world unit, as the original 36-unit braid had them.
const rootSegments = (perOriginal) => Math.round(perOriginal * (ROOT_TOP_Y - ROOT_BOTTOM_Y) / 36);

function braidPoint(y, phase, radius = 0.57) {
  const angle = y * 0.46 + phase;
  return new THREE.Vector3(
    Math.cos(angle) * radius + Math.sin(y * 0.21) * 0.12,
    y,
    Math.sin(angle) * radius
  );
}

function braidCurve(phase, radius, offset = 0) {
  return new THREE.CatmullRomCurve3(Array.from({ length: ROOT_POINTS }, (_, i) => {
    const y = ROOT_BOTTOM_Y + i * ROOT_STEP;
    const point = braidPoint(y, phase, radius);
    point.x += Math.cos(y * 0.46 + phase + offset) * 0.025;
    return point;
  }));
}

/**
 * Every tube as plain arrays: `kind` names its material in the scene
 * (ribbon, groove, silver or filament).
 * @returns {{ kind: string, position: Float32Array, normal: Float32Array, uv: Float32Array, index: Uint16Array | Uint32Array }[]}
 */
export function buildBraidTubes() {
  const tubes = [];
  const add = (kind, geometry) => {
    tubes.push({
      kind,
      position: geometry.attributes.position.array,
      normal: geometry.attributes.normal.array,
      uv: geometry.attributes.uv.array,
      index: geometry.index.array,
    });
  };
  for (let strand = 0; strand < 3; strand++) {
    const phase = strand * Math.PI * 2 / 3;
    add('ribbon', new THREE.TubeGeometry(braidCurve(phase, 0.57), rootSegments(420), 0.34, 20, false));
    // Fine longitudinal ribs give the pearl strands a woven surface.
    for (let rib = -3; rib <= 3; rib++) {
      const curve = new THREE.CatmullRomCurve3(Array.from({ length: ROOT_POINTS }, (_, i) => {
        const y = ROOT_BOTTOM_Y + i * ROOT_STEP;
        const point = braidPoint(y, phase);
        const angle = y * 0.46 + phase + rib * 0.15;
        point.x += Math.cos(angle) * 0.342;
        point.z += Math.sin(angle) * 0.342;
        return point;
      }));
      add('groove', new THREE.TubeGeometry(curve, rootSegments(300), 0.007, 4, false));
    }
    add('silver', new THREE.TubeGeometry(braidCurve(phase + 0.13, 0.95), rootSegments(420), 0.052, 10, false));
    add('filament', new THREE.TubeGeometry(braidCurve(phase + 0.13, 1.025), rootSegments(420), 0.02, 8, false));
  }
  return tubes;
}
