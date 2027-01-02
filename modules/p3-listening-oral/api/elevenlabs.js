import {
  DEFAULT_MODEL_ID,
  DEFAULT_VOICE_ID,
  DEFAULT_VOICE_NAME,
  VOICE_SETTINGS,
} from '../src/utils/voiceConfig.js';

const PLACEHOLDER_KEYS = new Set([
  '',
  'your_api_key_here',
  'your_elevenlabs_api_key_here',
  'your_voice_id_here',
]);

function isConfiguredValue(val) {
  const clean = String(val || '').trim();
  return Boolean(clean) && !PLACEHOLDER_KEYS.has(clean);
}

async function callElevenLabs({ apiKey, voiceId, modelId, text, settings }) {
  return fetch(`https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}`, {
    method: 'POST',
    signal: AbortSignal.timeout(20000),
    headers: {
      'xi-api-key': apiKey,
      'Content-Type': 'application/json',
      Accept: 'audio/mpeg',
    },
    body: JSON.stringify({
      text,
      model_id: modelId,
      voice_settings: settings,
    }),
  });
}

export default async function handler(req, res) {
  const apiKey = (process.env.ELEVENLABS_API_KEY || '').trim();
  const envVoiceId = (process.env.ELEVENLABS_VOICE_ID || '').trim();
  const modelId = isConfiguredValue(process.env.ELEVENLABS_MODEL_ID)
    ? process.env.ELEVENLABS_MODEL_ID.trim()
    : DEFAULT_MODEL_ID;
  const voiceId = isConfiguredValue(envVoiceId) ? envVoiceId : DEFAULT_VOICE_ID;
  const hasKey = isConfiguredValue(apiKey);

  if (req.method === 'GET') {
    return res.status(200).json({
      configured: hasKey,
      mode: hasKey ? 'elevenlabs' : 'fallback',
      voiceName: DEFAULT_VOICE_NAME,
      voiceId,
      modelId,
      message: hasKey
        ? `ElevenLabs narration endpoint is ready (${DEFAULT_VOICE_NAME}).`
        : 'ELEVENLABS_API_KEY is not configured yet. Using built-in browser speech fallback.',
    });
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { text, style = 'narration' } = req.body || {};
  const cleanText = typeof text === 'string' ? text.trim() : '';

  if (!cleanText || cleanText.length > 1000) {
    return res.status(400).json({
      error: 'Text must be a non-empty string up to 1000 characters.',
    });
  }

  if (!hasKey) {
    return res.status(503).json({
      error: 'ELEVENLABS_API_KEY not configured',
      fallback: true,
    });
  }

  const settings = VOICE_SETTINGS[style] || VOICE_SETTINGS.narration;

  try {
    const upstream = await callElevenLabs({
      apiKey,
      voiceId,
      modelId,
      text: cleanText,
      settings,
    });

    if (!upstream.ok) {
      const mappedStatus = [401, 403, 429, 500, 502].includes(upstream.status)
        ? upstream.status
        : 502;
      return res.status(mappedStatus).json({
        error: `ElevenLabs returned status ${upstream.status}`,
        fallback: true,
      });
    }

    const audioBuffer = Buffer.from(await upstream.arrayBuffer());
    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    return res.status(200).send(audioBuffer);
  } catch {
    return res.status(502).json({
      error: 'Unable to reach ElevenLabs audio service.',
      fallback: true,
    });
  }
}
