import { GESTURE_CONFIG } from './gestureConfig';

/**
 * Manages webcam lifecycle, permissions, and clean resource disposal.
 * Never activates automatically; always requires explicit user action.
 */
export class CameraManager {
  constructor() {
    this.stream = null;
    this.videoElement = null;
    this.onTrackEnded = null;
  }

  static isSupported() {
    return (
      typeof navigator !== 'undefined' &&
      Boolean(navigator.mediaDevices && navigator.mediaDevices.getUserMedia)
    );
  }

  async start(videoElement, onTrackEnded) {
    if (!CameraManager.isSupported()) {
      throw new Error('UNSUPPORTED_BROWSER');
    }

    this.stop();
    this.videoElement = videoElement;
    this.onTrackEnded = onTrackEnded;

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: GESTURE_CONFIG.camera.width },
          height: { ideal: GESTURE_CONFIG.camera.height },
          facingMode: GESTURE_CONFIG.camera.facingMode,
        },
        audio: false,
      });

      this.stream = stream;

      const videoTracks = stream.getVideoTracks();
      if (videoTracks.length > 0) {
        videoTracks[0].addEventListener('ended', this.handleTrackEnded);
      }

      if (this.videoElement) {
        this.videoElement.srcObject = stream;
        this.videoElement.playsInline = true;
        this.videoElement.muted = true;
        await this.videoElement.play();
      }

      return stream;
    } catch (err) {
      this.stop();
      throw this.normalizeError(err);
    }
  }

  handleTrackEnded = () => {
    if (typeof this.onTrackEnded === 'function') {
      this.onTrackEnded();
    }
  };

  stop() {
    if (this.stream) {
      const tracks = this.stream.getTracks();
      tracks.forEach((track) => {
        track.removeEventListener('ended', this.handleTrackEnded);
        track.stop();
      });
      this.stream = null;
    }

    if (this.videoElement) {
      this.videoElement.pause();
      this.videoElement.srcObject = null;
      this.videoElement = null;
    }

    this.onTrackEnded = null;
  }

  normalizeError(err) {
    const name = err?.name || '';
    if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
      return new Error('PERMISSION_DENIED');
    }
    if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
      return new Error('CAMERA_UNAVAILABLE');
    }
    if (name === 'NotReadableError' || name === 'TrackStartError') {
      return new Error('CAMERA_IN_USE');
    }
    if (name === 'OverconstrainedError') {
      return new Error('CAMERA_UNAVAILABLE');
    }
    return new Error('CAMERA_ERROR');
  }
}
