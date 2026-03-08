const { GoogleGenAI } = require("@google/genai");
const ai = new GoogleGenAI({});

// Simple helper to create a WAV header for PCM data
function encodeWav(pcmBuffer, sampleRate) {
  const header = Buffer.alloc(44);
  header.write('RIFF', 0);
  header.writeUInt32LE(36 + pcmBuffer.length, 4);
  header.write('WAVE', 8);
  header.write('fmt ', 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20); // PCM format
  header.writeUInt16LE(1, 22); // Mono
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(sampleRate * 2, 28); // Byte rate
  header.writeUInt16LE(2, 32); // Block align
  header.writeUInt16LE(16, 34); // Bits per sample
  header.write('data', 36);
  header.writeUInt32LE(pcmBuffer.length, 40);
  return Buffer.concat([header, pcmBuffer]);
}

exports.generateAudio = async (req, res) => {
  const { text } = req.body;
  
  if (!text) return res.status(400).json({ error: "Text is required" });

  console.log("generating audio: ", text);

  try {
    const result = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: `Say like your are explaning this: ${text}` }] }],
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Kore' },
            },
        },
      },
   });
    // Gemini returns the audio in the first part of the response
    const audioPart = result.candidates[0].content.parts.find(p => p.inlineData);
    
    if (!audioPart) throw new Error("No audio data returned from Gemini");

    const pcmData = Buffer.from(audioPart.inlineData.data, 'base64');

    // Helper to wrap PCM in a WAV header so the browser can play it
    const wavBuffer = encodeWav(pcmData, 24000); // Gemini usually outputs at 24kHz

    res.set('Content-Type', 'audio/wav');
    res.send(wavBuffer);

  } catch (err) {
    console.error("Gemini TTS Error:", err);
    res.status(500).json({ error: err.message });
  }
};