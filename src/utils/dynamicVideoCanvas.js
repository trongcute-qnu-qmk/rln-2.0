/**
 * Dynamic Video Canvas & Stream Helpers for RICK LY PRO V3
 * Renders animated procedural video frames for 9:16 and 16:9 aspect ratios.
 * Also supports MediaRecorder stream generation for standard HTML5 <video> elements.
 */

export class VideoCanvasEngine {
  constructor(canvas, options = {}) {
    this.canvas = canvas;
    this.ctx = canvas ? canvas.getContext('2d') : null;
    this.aspectRatio = options.aspectRatio || '16:9';
    this.title = options.title || 'Cosmic Cyberpunk Synthesis';
    this.theme = options.theme || 'neon'; // neon | cyberpunk | anime | hyperlapse
    this.fps = options.fps || 60;
    this.isPlaying = false;
    this.animationFrameId = null;
    this.startTime = Date.now();
    this.currentTime = 0;
    this.duration = options.duration || 15; // 15s default video length
    this.particles = [];
    this.onTimeUpdate = options.onTimeUpdate || null;
    this.onEnded = options.onEnded || null;

    this.initResolution();
    this.initParticles();
  }

  initResolution() {
    if (!this.canvas) return;
    if (this.aspectRatio === '9:16') {
      this.canvas.width = 540;
      this.canvas.height = 960;
    } else {
      this.canvas.width = 960;
      this.canvas.height = 540;
    }
  }

  setAspectRatio(ratio) {
    this.aspectRatio = ratio;
    this.initResolution();
  }

  initParticles() {
    this.particles = [];
    const particleCount = 80;
    const w = this.canvas ? this.canvas.width : 960;
    const h = this.canvas ? this.canvas.height : 540;

    for (let i = 0; i < particleCount; i++) {
      this.particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        radius: Math.random() * 3 + 1,
        vx: (Math.random() - 0.5) * 1.5,
        vy: (Math.random() - 0.5) * 1.5,
        hue: Math.random() * 60 + (this.theme === 'cyberpunk' ? 280 : 180),
        alpha: Math.random() * 0.7 + 0.3,
      });
    }
  }

  play() {
    if (this.isPlaying) return;
    this.isPlaying = true;
    this.startTime = Date.now() - this.currentTime * 1000;
    this.loop();
  }

  pause() {
    this.isPlaying = false;
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
    }
  }

  seek(seconds) {
    this.currentTime = Math.max(0, Math.min(seconds, this.duration));
    this.startTime = Date.now() - this.currentTime * 1000;
    this.renderFrame();
    if (this.onTimeUpdate) this.onTimeUpdate(this.currentTime);
  }

  loop = () => {
    if (!this.isPlaying) return;
    const now = Date.now();
    this.currentTime = (now - this.startTime) / 1000;

    if (this.currentTime >= this.duration) {
      this.currentTime = 0;
      this.startTime = now;
      if (this.onEnded) this.onEnded();
    }

    this.renderFrame();
    if (this.onTimeUpdate) this.onTimeUpdate(this.currentTime);

    this.animationFrameId = requestAnimationFrame(this.loop);
  };

  renderFrame() {
    if (!this.ctx || !this.canvas) return;
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    const t = this.currentTime;

    // Background base
    ctx.fillStyle = '#040714';
    ctx.fillRect(0, 0, w, h);

    // Glowing Radial Center
    const gradient = ctx.createRadialGradient(
      w / 2 + Math.sin(t * 1.2) * (w * 0.15),
      h / 2 + Math.cos(t * 1.5) * (h * 0.15),
      20,
      w / 2,
      h / 2,
      Math.max(w, h) * 0.7
    );
    gradient.addColorStop(0, 'rgba(0, 240, 255, 0.35)');
    gradient.addColorStop(0.5, 'rgba(112, 0, 255, 0.2)');
    gradient.addColorStop(1, 'rgba(4, 7, 20, 0.95)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, w, h);

    // Grid lines (3D Perspective effect)
    ctx.strokeStyle = 'rgba(0, 240, 255, 0.15)';
    ctx.lineWidth = 1;
    const gridSize = 40;
    const offset = (t * 40) % gridSize;

    ctx.beginPath();
    for (let x = 0; x < w; x += gridSize) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
    }
    for (let y = offset; y < h; y += gridSize) {
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
    }
    ctx.stroke();

    // Animated Dynamic Sine Wave Visualizer
    ctx.beginPath();
    ctx.lineWidth = 3;
    ctx.strokeStyle = 'rgba(0, 240, 255, 0.8)';
    for (let x = 0; x < w; x += 5) {
      const y = h / 2 + Math.sin(x * 0.015 + t * 4) * 35 + Math.cos(x * 0.03 - t * 2) * 20;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Secondary Wave (Purple Glow)
    ctx.beginPath();
    ctx.lineWidth = 2;
    ctx.strokeStyle = 'rgba(255, 0, 127, 0.7)';
    for (let x = 0; x < w; x += 5) {
      const y = h / 2 + Math.sin(x * 0.02 - t * 3) * 45 + Math.sin(t * 5) * 10;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Particle Swarm Update & Draw
    this.particles.forEach((p) => {
      p.x += p.vx + Math.sin(t + p.y * 0.01) * 0.5;
      p.y += p.vy + Math.cos(t + p.x * 0.01) * 0.5;

      if (p.x < 0) p.x = w;
      if (p.x > w) p.x = 0;
      if (p.y < 0) p.y = h;
      if (p.y > h) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${p.hue + (t * 20) % 60}, 100%, 65%, ${p.alpha})`;
      ctx.shadowBlur = 10;
      ctx.shadowColor = 'rgba(0, 240, 255, 0.8)';
      ctx.fill();
      ctx.shadowBlur = 0;
    });

    // Central HUD Overlay Badge
    const badgeW = this.aspectRatio === '9:16' ? w * 0.75 : w * 0.5;
    const badgeH = 70;
    const badgeX = (w - badgeW) / 2;
    const badgeY = h * 0.82;

    ctx.fillStyle = 'rgba(4, 7, 20, 0.75)';
    ctx.strokeStyle = 'rgba(0, 240, 255, 0.5)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(badgeX, badgeY, badgeW, badgeH, 12);
    ctx.fill();
    ctx.stroke();

    // Text & Branding
    ctx.textAlign = 'center';
    ctx.fillStyle = '#00f0ff';
    ctx.font = 'bold 16px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`RICK LY PRO V3 • ${this.aspectRatio} PREVIEW`, w / 2, badgeY + 28);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '12px "JetBrains Mono", monospace';
    const timeStr = `${t.toFixed(1)}s / ${this.duration}.0s • ${this.aspectRatio === '9:16' ? '1080x1920 (Vertical)' : '1920x1080 (Landscape)'}`;
    ctx.fillText(timeStr, w / 2, badgeY + 50);

    // Live REC dot
    ctx.beginPath();
    ctx.arc(badgeX + 25, badgeY + 28, 5, 0, Math.PI * 2);
    ctx.fillStyle = Math.floor(t * 2) % 2 === 0 ? '#ef4444' : '#7f1d1d';
    ctx.fill();
  }

  destroy() {
    this.pause();
    this.ctx = null;
    this.canvas = null;
  }
}

/**
 * Creates a MediaStream object or WebM Video URL from a synthetic canvas renderer
 * for testing standard HTML5 video elements.
 */
export async function createSampleVideoBlobUrl(aspectRatio = '16:9', durationSec = 5) {
  return new Promise((resolve) => {
    const canvas = document.createElement('canvas');
    canvas.width = aspectRatio === '9:16' ? 360 : 640;
    canvas.height = aspectRatio === '9:16' ? 640 : 360;

    const engine = new VideoCanvasEngine(canvas, {
      aspectRatio,
      duration: durationSec,
    });

    // Check if MediaRecorder is supported
    if (typeof MediaRecorder === 'undefined' || !canvas.captureStream) {
      // Return canvas data URL fallback
      resolve(canvas.toDataURL());
      return;
    }

    try {
      const stream = canvas.captureStream(30);
      const recorder = new MediaRecorder(stream, { mimeType: 'video/webm' });
      const chunks = [];

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunks.push(e.data);
      };

      recorder.onstop = () => {
        engine.destroy();
        const blob = new Blob(chunks, { type: 'video/webm' });
        resolve(URL.createObjectURL(blob));
      };

      engine.play();
      recorder.start();

      setTimeout(() => {
        recorder.stop();
      }, durationSec * 1000);
    } catch (e) {
      console.warn('MediaRecorder error fallback to dynamic engine:', e);
      resolve(null);
    }
  });
}

export const SAMPLE_VIDEO_PRESETS = [
  {
    id: 'preset-cyberpunk',
    name: 'Cyberpunk Neon City',
    aspectRatios: ['9:16', '16:9'],
    duration: '15s',
    fps: 60,
    tags: ['Cyberpunk', 'Neon', 'Sci-Fi'],
    thumbnail: 'linear-gradient(135deg, #00f0ff 0%, #7000ff 100%)',
    description: 'Dynamic neon grid with pulsing energy waves and cybernetic reflections.'
  },
  {
    id: 'preset-anime',
    name: 'Cinematic Anime Dream',
    aspectRatios: ['9:16', '16:9'],
    duration: '12s',
    fps: 60,
    tags: ['Anime', 'Fantasy', 'Vibrant'],
    thumbnail: 'linear-gradient(135deg, #ff007f 0%, #7000ff 100%)',
    description: 'Vibrant cherry blossom atmospheric particle synthesis.'
  },
  {
    id: 'preset-hyperlapse',
    name: 'Photorealistic Hyper-lapse',
    aspectRatios: ['16:9', '9:16'],
    duration: '20s',
    fps: 60,
    tags: ['Realistic', '4K', 'Urban'],
    thumbnail: 'linear-gradient(135deg, #0066ff 0%, #00f0ff 100%)',
    description: 'Time-dilation cosmic city light trails with depth motion.'
  }
];
