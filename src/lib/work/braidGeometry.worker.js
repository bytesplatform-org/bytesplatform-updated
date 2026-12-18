import { buildBraidTubes } from './braidGeometry';

// Builds the braid off the main thread and hands its buffers over without
// copying them.
self.onmessage = () => {
  const tubes = buildBraidTubes();
  const transfer = tubes.flatMap(tube => [tube.position.buffer, tube.normal.buffer, tube.uv.buffer, tube.index.buffer]);
  self.postMessage(tubes, transfer);
};
