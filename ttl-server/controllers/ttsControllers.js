const textToSpeech = require('@google-cloud/text-to-speech');
const client = new textToSpeech.TextToSpeechClient();

exports.generateAudio = async (req, res) => {
  const { text } = req.body; // The Hinglish text from Gemini

  const request = {
    input: { text },
    voice: { languageCode: 'hi-IN', name: 'hi-IN-Neural2-C' }, // High-quality Hindi/English voice
    audioConfig: { audioEncoding: 'MP3' },
  };

  const [response] = await client.synthesizeSpeech(request);
  res.set('Content-Type', 'audio/mpeg');
  res.send(response.audioContent); // This is your buffer!
};