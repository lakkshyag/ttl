const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({});

exports.generateCourseContent = async (topic) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview", // Use the stable Gemini 3 Flash model
      contents: [{
        role: "user",
        parts: [{
          text: `
            Generate a comprehensive online course about "${topic}".
            Return a valid JSON object ONLY. 
            Structure:
            {
              "title": "String",
              "description": "String",
              "modules": [
                {
                  "title": "String",
                  "lessons": [
                    {
                      "title": "String",
                      "content": ["Array of strings including Hinglish explanation"],
                      "isEnriched": true
                    }
                  ]
                }
              ]
            }
            Do not include markdown code blocks like \`\`\`json.
          `
        }]
      }]
    });

    // The new SDK returns the text directly on the response object
    const text = response.text;
    return JSON.parse(text);
    
  } catch (error) {
    console.error("GenAI Error:", error);
    throw new Error("Failed to generate course content via Gemini 3.");
  }
};