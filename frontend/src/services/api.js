/**
 * API and Server-Sent Events (SSE) Client Service
 * Handles communication with NestJS backend API.
 */

const API_BASE_URL = 'http://localhost:3000';

/**
 * Sends request to generate a video job.
 * @param {Object} payload - Job parameters
 * @param {string} payload.prompt - Video description prompt
 * @param {Array<string>} [payload.imageUrls] - Image URLs or base64 strings
 * @param {'9:16'|'16:9'} payload.aspectRatio - Selected aspect ratio
 * @param {Object} [payload.options] - Advanced settings (motion, camera, seed, etc.)
 * @returns {Promise<{jobId: string, status: string, message: string}>}
 */
export async function createVideoJob({ prompt, imageUrls = [], aspectRatio = '9:16', options = {} }) {
  try {
    const response = await fetch(`${API_BASE_URL}/api/video/generate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        prompt,
        imageUrls,
        aspectRatio,
        options,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `Lỗi server (${response.status})`);
    }

    return await response.json();
  } catch (err) {
    console.warn('API error, attempting fallback or throwing:', err);
    throw err;
  }
}

/**
 * Subscribes to SSE stream for a specific video generation job.
 * @param {string} jobId - Unique job identifier
 * @param {function(Object): void} onMessage - Callback for SSE data events ({ stage, stageName, progress, videoUrl, error })
 * @param {function(Event): void} [onError] - Callback for SSE error events
 * @returns {function(): void} Unsubscribe function to close EventSource
 */
export function subscribeToJobSSE(jobId, onMessage, onError) {
  if (!jobId) {
    console.error('Job ID is required for SSE subscription');
    return () => {};
  }

  const sseUrl = `${API_BASE_URL}/api/video/sse/${jobId}`;
  console.log(`Connecting SSE to: ${sseUrl}`);
  const eventSource = new EventSource(sseUrl);

  eventSource.onmessage = (event) => {
    try {
      const data = JSON.parse(event.data);
      if (onMessage) {
        onMessage(data);
      }
      // Auto-close on completion or terminal error
      if (data.progress >= 100 || data.error) {
        console.log('SSE Stream finished or encountered error, closing EventSource.');
        eventSource.close();
      }
    } catch (e) {
      console.error('Failed to parse SSE event data:', event.data, e);
    }
  };

  eventSource.onerror = (err) => {
    console.error('SSE Connection Error:', err);
    if (onError) {
      onError(err);
    }
  };

  // Return unsubscribe cleanup function
  return () => {
    console.log(`Closing SSE connection for job: ${jobId}`);
    eventSource.close();
  };
}

/**
 * Enhances prompt text using AI prompt enhancer logic/endpoint.
 * @param {string} currentPrompt 
 * @returns {Promise<string>} Enhanced prompt text
 */
export async function enhancePromptApi(currentPrompt) {
  // If backend enhancer endpoint is available
  try {
    const res = await fetch(`${API_BASE_URL}/api/video/enhance-prompt`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt: currentPrompt }),
    });
    if (res.ok) {
      const data = await res.json();
      return data.enhancedPrompt || data.prompt;
    }
  } catch {
    // Client-side fallback enhancer if server endpoint is not running
  }

  // Fallback intelligent enhancement if backend is not active
  const enhancements = [
    "cinematic lighting, ultra detailed 8k resolution, photorealistic, dramatic depth of field, 35mm film grain, masterpiece",
    "hyperrealistic, smooth motion, high dynamic range HDR, volumetric lighting, epic scale, 60fps cinematic render",
    "unreal engine 5 render, raytracing reflections, crisp focus, vivid colors, atmospheric depth, filmic grading"
  ];
  const randomSuffix = enhancements[Math.floor(Math.random() * enhancements.length)];
  
  if (!currentPrompt.trim()) {
    return `Một khung cảnh tuyệt đẹp với ${randomSuffix}`;
  }
  return `${currentPrompt.trim()}, ${randomSuffix}`;
}
