import { GESTURE_CONFIG } from './gestureConfig';

/**
 * Lazy-loads MediaPipe Tasks Vision HandLandmarker only when activated.
 * Prevents duplicate initialization and overlapping inference calls.
 */
export class HandLandmarkDetector {
  constructor() {
    this.handLandmarker = null;
    this.faceLandmarker = null;
    this.isInitializing = false;
    this.isInferring = false;
    this.lastVideoTime = -1;
  }

  async initialize() {
    if (this.handLandmarker) return this.handLandmarker;
    if (this.isInitializing) {
      throw new Error('MODEL_ALREADY_INITIALIZING');
    }

    this.isInitializing = true;
    try {
      const vision = await import('@mediapipe/tasks-vision');
      const { FilesetResolver, HandLandmarker, FaceLandmarker } = vision;

      const filesetResolver = await Promise.race([
        FilesetResolver.forVisionTasks(GESTURE_CONFIG.model.wasmBaseUrl),
        new Promise((_, reject) =>
          setTimeout(() => reject(new Error('MODEL_TIMEOUT')), 15000)
        ),
      ]);

      const createLandmarker = (delegate) =>
        HandLandmarker.createFromOptions(filesetResolver, {
          baseOptions: {
            modelAssetPath: GESTURE_CONFIG.model.modelAssetPath,
            delegate,
          },
          runningMode: 'VIDEO',
          numHands: GESTURE_CONFIG.model.numHands,
          minHandDetectionConfidence: GESTURE_CONFIG.model.minHandDetectionConfidence,
          minHandPresenceConfidence: GESTURE_CONFIG.model.minHandPresenceConfidence,
          minTrackingConfidence: GESTURE_CONFIG.model.minTrackingConfidence,
        });

      try {
        this.handLandmarker = await Promise.race([
          createLandmarker('GPU'),
          new Promise((_, reject) =>
            setTimeout(() => reject(new Error('MODEL_TIMEOUT')), 15000)
          ),
        ]);
      } catch {
        // Fallback to CPU delegate if GPU delegate fails or hangs
        this.handLandmarker = await Promise.race([
          createLandmarker('CPU'),
          new Promise((_, reject) =>
            setTimeout(() => reject(new Error('MODEL_TIMEOUT')), 15000)
          ),
        ]);
      }

      // Initialize FaceLandmarker for eyeball cursor & 3-blink click
      try {
        this.faceLandmarker = await FaceLandmarker.createFromOptions(filesetResolver, {
          baseOptions: {
            modelAssetPath: GESTURE_CONFIG.model.faceModelAssetPath,
            delegate: 'CPU',
          },
          runningMode: 'VIDEO',
          numFaces: 1,
          outputFaceBlendshapes: true,
        });
      } catch (faceErr) {
        console.warn('[AirGesture] FaceLandmarker unavailable, eye tracking disabled:', faceErr);
        this.faceLandmarker = null;
      }

      return this.handLandmarker;
    } catch (err) {
      console.error('[AirGesture] Model init error:', err);
      this.handLandmarker = null;
      throw new Error('MODEL_INIT_FAILED', { cause: err });
    } finally {
      this.isInitializing = false;
    }
  }

  detect(videoElement, timestampMs) {
    if (
      !this.handLandmarker ||
      !videoElement ||
      videoElement.readyState < 2 ||
      this.isInferring
    ) {
      return null;
    }

    if (videoElement.currentTime === this.lastVideoTime) {
      return null;
    }

    this.isInferring = true;
    this.lastVideoTime = videoElement.currentTime;

    try {
      const handResult = this.handLandmarker.detectForVideo(videoElement, timestampMs);
      const faceResult = this.faceLandmarker
        ? this.faceLandmarker.detectForVideo(videoElement, timestampMs)
        : null;
      return {
        landmarks: handResult?.landmarks || [],
        faceLandmarks: faceResult?.faceLandmarks || [],
        faceBlendshapes: faceResult?.faceBlendshapes || [],
      };
    } catch {
      return null;
    } finally {
      this.isInferring = false;
    }
  }

  dispose() {
    if (this.handLandmarker) {
      try {
        this.handLandmarker.close();
      } catch {
        // Ignore close errors during teardown
      }
      this.handLandmarker = null;
    }
    if (this.faceLandmarker) {
      try {
        this.faceLandmarker.close();
      } catch {
        // Ignore close errors during teardown
      }
      this.faceLandmarker = null;
    }
    this.isInitializing = false;
    this.isInferring = false;
    this.lastVideoTime = -1;
  }
}
