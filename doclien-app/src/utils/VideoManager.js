// Map of module IDs to their respective background video paths
const VIDEO_MAP = {
  'dashboard': '/assets/videos/bg/12676758_3840_2160_30fps.mp4',
  'sales': '/assets/videos/bg/12676888_3840_2160_30fps.mp4',
  'crm': '/assets/videos/bg/12676946_3840_2160_30fps.mp4',
  'customers': '/assets/videos/bg/12681526_3840_2160_30fps.mp4',
  'inventory': '/assets/videos/bg/12681530_1920_1080_30fps.mp4',
  'finance': '/assets/videos/bg/12742485_3840_2160_30fps.mp4',
  'marketing': '/assets/videos/bg/12778042_3840_2160_30fps.mp4',
  'reports': '/assets/videos/bg/12778048_3840_2160_30fps.mp4',
  'activities': '/assets/videos/bg/13218537_3840_2160_30fps.mp4',
  'automation': '/assets/videos/bg/13516028_3840_2160_30fps.mp4',
  'team': '/assets/videos/bg/14683997_3840_2160_30fps.mp4',
  'settings': '/assets/videos/bg/14684261_3840_2160_30fps.mp4',
  'support': '/assets/videos/bg/15114792_1920_1080_30fps.mp4',
  'global': '/assets/videos/bg/8733062-uhd_3840_2160_30fps.mp4'
};

// Array of all 14 background video paths for the global shuffled playlist
export const ALL_VIDEOS = [
  '/assets/videos/bg/12676758_3840_2160_30fps.mp4',
  '/assets/videos/bg/12676888_3840_2160_30fps.mp4',
  '/assets/videos/bg/12676946_3840_2160_30fps.mp4',
  '/assets/videos/bg/12681526_3840_2160_30fps.mp4',
  '/assets/videos/bg/12681530_1920_1080_30fps.mp4',
  '/assets/videos/bg/12742485_3840_2160_30fps.mp4',
  '/assets/videos/bg/12778042_3840_2160_30fps.mp4',
  '/assets/videos/bg/12778048_3840_2160_30fps.mp4',
  '/assets/videos/bg/13218537_3840_2160_30fps.mp4',
  '/assets/videos/bg/13516028_3840_2160_30fps.mp4',
  '/assets/videos/bg/14683997_3840_2160_30fps.mp4',
  '/assets/videos/bg/14684261_3840_2160_30fps.mp4',
  '/assets/videos/bg/15114792_1920_1080_30fps.mp4',
  '/assets/videos/bg/8733062-uhd_3840_2160_30fps.mp4'
];

class VideoManagerService {
  constructor() {
    this.preloadedVideos = new Map();
  }

  /**
   * Returns a shuffled array of all video paths
   */
  getShuffledPlaylist() {
    const shuffled = [...ALL_VIDEOS];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }

  /**
   * Get the video path for a given module name.
   * Extracts the root module name from the path.
   */
  getVideoPath(moduleName) {
    if (!moduleName) return VIDEO_MAP['dashboard'];
    const key = moduleName.toLowerCase();
    return VIDEO_MAP[key] || VIDEO_MAP['dashboard'];
  }

  /**
   * Preload a video in the background to ensure seamless transitions.
   */
  preloadVideo(moduleName) {
    const videoPath = this.getVideoPath(moduleName);
    
    // Skip if already preloaded
    if (this.preloadedVideos.has(videoPath)) return;

    try {
      const video = document.createElement('video');
      video.src = videoPath;
      video.preload = 'auto';
      video.muted = true;
      video.style.display = 'none';

      // Attach to DOM briefly to force browser to buffer, then remove
      document.body.appendChild(video);
      
      // We don't actually play it, just let the browser fetch the metadata & chunks
      video.onloadeddata = () => {
        this.preloadedVideos.set(videoPath, true);
        video.remove();
      };
      
      video.onerror = () => {
        console.warn(`[VideoManager] Failed to preload video: ${videoPath}. Check if file exists.`);
        video.remove();
      };
    } catch (e) {
      console.error('[VideoManager] Preload error:', e);
    }
  }

  /**
   * Extract module name from current pathname
   */
  getModuleFromPath(pathname) {
    if (!pathname || pathname === '/') return 'dashboard';
    
    // e.g., "/sales/billing" -> "sales"
    const parts = pathname.split('/').filter(Boolean);
    return parts[0] || 'dashboard';
  }
}

export const VideoManager = new VideoManagerService();
