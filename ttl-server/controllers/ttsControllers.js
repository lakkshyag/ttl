const { GoogleGenAI } = require("@google/genai");
const cloudinary = require('cloudinary').v2;
const ai = new GoogleGenAI({});

cloudinary.config({ 
  cloud_name: process.env.CLOUDINARY_NAME, 
  api_key: process.env.CLOUDINARY_KEY, 
  api_secret: process.env.CLOUDINARY_SECRET 
});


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
  const { text, lessonId } = req.body;
  if (!text) return res.status(400).json({ error: "Text is required" });

  const Lesson = require('../models/Lesson');

  try {

    const lesson = await Lesson.findById(lessonId);
    if (lesson.audioUrl) {
      return res.json({ url: lesson.audioUrl });
    }

    const result = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: `Speak like your are explaning this: ${text}` }] }],
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Zubenelgenubi' },
          },
        },
      },
    });

    const audioPart = result.candidates[0].content.parts.find(p => p.inlineData);
    
    if (!audioPart) throw new Error("No audio data returned from Gemini");

    const pcmData = Buffer.from(audioPart.inlineData.data, 'base64');

    const wavBuffer = encodeWav(pcmData, 24000); // Gemini usually outputs at 24kHz

    // Upload to Cloudinary
    const uploadResult = await new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        { resource_type: 'video', public_id: `audio_${lessonId}`, format: 'wav' },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }
      );
      uploadStream.end(wavBuffer);
    });

    lesson.audioUrl = uploadResult.secure_url;
    await lesson.save();

    res.json({ url: lesson.audioUrl });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};