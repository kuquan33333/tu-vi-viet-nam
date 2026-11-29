import Human from '@vladmandic/human/dist/human.esm.js';

type Backend = 'webgl' | 'cpu';
type Request = { type: 'detect'; id: number; bitmap: ImageBitmap } | { type: 'dispose' };
type Response = { type: 'result'; id: number; backend: Backend; faces: Array<{ score: number; landmarks: number }> } | { type: 'error'; id: number; message: string };
type Runtime = InstanceType<typeof Human>;
const MAX_MODEL_ASSET_BYTES = 25 * 1024 * 1024;
const scope = self as unknown as { onmessage: ((event: MessageEvent<Request>) => void) | null; postMessage: (message: Response) => void };
let runtime: Runtime | null = null;
let loading: Promise<Runtime> | null = null;
let disposed = false;

function createConfig(backend: Backend) {
  return {
    backend,
    modelBasePath: '/models/face-landmarker/',
    cacheModels: false,
    validateModels: true,
    debug: false,
    async: true,
    warmup: 'face' as const,
    filter: { enabled: false },
    face: {
      enabled: true,
      detector: { enabled: true, modelPath: 'blazeface.json', maxDetected: 4, minConfidence: 0.3 },
      mesh: { enabled: true, modelPath: 'facemesh.json', keepInvalid: false },
      attention: { enabled: false },
      iris: { enabled: false },
      description: { enabled: false },
      emotion: { enabled: false },
      antispoof: { enabled: false },
      liveness: { enabled: false },
      gear: { enabled: false },
    },
    body: { enabled: false },
    hand: { enabled: false },
    object: { enabled: false },
    gesture: { enabled: false },
    segmentation: { enabled: false },
  };
}

async function getRuntime(): Promise<Runtime> {
  if (runtime) return runtime;
  if (!loading) {
    loading = (async () => {
      const gpu = new Human(createConfig('webgl'));
      try {
        await gpu.load();
        return gpu;
      } catch {
        try { gpu.models.reset(); } catch { /* best-effort release after failed GPU init */ }
        try { gpu.tf?.disposeVariables?.(); } catch { /* best-effort release after failed GPU init */ }
        const cpu = new Human(createConfig('cpu'));
        await cpu.load();
        return cpu;
      }
    })();
  }
  try {
    runtime = await loading;
    return runtime;
  } catch (error) {
    loading = null;
    throw error;
  }
}

scope.onmessage = (event) => {
  const request = event.data;
  if (request.type === 'dispose') {
    disposed = true;
    runtime?.models.reset();
    try { runtime?.tf?.disposeVariables?.(); } catch { /* best-effort release */ }
    runtime = null;
    loading = null;
    return;
  }
  void (async () => {
    try {
      const engine = await getRuntime();
      if (disposed) return;
      const result = await engine.detect(request.bitmap);
      const faces = (result.face ?? []).map((face) => ({
        score: face.score,
        landmarks: face.meshRaw?.length ?? 0,
      }));
      if (faces.some((face) => face.landmarks !== 468)) {
        throw new Error('Mô hình trả về topology không phải 468 điểm đã khóa.');
      }
      const backend = engine.tf?.getBackend?.() === 'cpu' ? 'cpu' : 'webgl';
      scope.postMessage({ type: 'result', id: request.id, backend, faces });
    } catch (error) {
      scope.postMessage({
        type: 'error',
        id: request.id,
        message: error instanceof Error ? error.message : 'Không thể chạy mô hình landmark cục bộ.',
      });
    } finally {
      request.bitmap.close();
    }
  })();
};