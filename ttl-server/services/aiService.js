const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({});

const parseGeminiResponse = (result) => {
  // 1. Get the text string. 
  // In your version of the SDK, result.text is usually the property.
  let rawText = "";
  
  if (typeof result.text === 'function') {
    rawText = result.text();
  } else if (typeof result.text === 'string') {
    rawText = result.text;
  } else {
    // Fallback for some SDK versions to find the actual content string
    rawText = result.candidates[0].content.parts[0].text;
  }

  try {
    // 2. Clear out any Markdown or "Thinking" artifacts
    const startIdx = rawText.indexOf('{');
    const endIdx = rawText.lastIndexOf('}');
    
    if (startIdx === -1 || endIdx === -1) {
      throw new Error("No JSON object found in response");
    }

    const cleanJson = rawText.substring(startIdx, endIdx + 1);
    return JSON.parse(cleanJson);
  } catch (error) {
    console.error("Parse Error. Raw text was:", rawText);
    throw new Error("Failed to parse AI JSON: " + error.message);
  }
};

// 1. Generate the Syllabus (Titles only)
exports.generateSyllabus = async (topic) => {
  try {
    const prompt = `
      Create a syllabus for a course about "${topic}".
      Provide a JSON object with a title, short description, and modules.
      Each module should have a title and a list of lessons (titles only).
      
      Validation Rules:
      1. If the topic is nonsensical, harmful, or cannot be reasonably turned into an educational course, 
         set "isValidTopic" to false and provide a helpful "errorMessage".
      2. If the topic is valid, set "isValidTopic" to true and "errorMessage" to null.

      Structure (Return ONLY this JSON):
      {
        "isValidTopic": boolean,
        "errorMessage": string | null,
        "title": "Course Title",
        "description": "Summary",
        "modules": [
          {
            "title": "Module 1",
            "lessons": [{ "title": "Lesson 1.1" }]
          }
        ]
      }
    `;

    const result = await ai.models.generateContent({
      model: "gemini-2.5-flash", // Use the stable Gemini 3 Flash model
      contents: [{
        role: "user",
        parts: [{
          text: prompt,
        }],
        generationConfig: {
          responseMimeType: "application/json",
        }
      }]
    });

    const parsedResponse = parseGeminiResponse(result);
    // Check validation on the backend before returning to frontend
    if (!parsedResponse.isValidTopic) {
      throw new Error(parsedResponse.errorMessage || "Invalid topic provided.");
    }

    return parsedResponse;
  } catch (error) {
    console.error("Syllabus Gen Error:", error);
    throw error;
  }
};

// 2. Generate Content for a specific lesson (On-demand)
exports.generateLessonContent = async (courseTitle, lessonTitle, context) => {
  try {
    const prompt = `
      You are an expert teacher writing a lesson for a course on "${courseTitle}".
      User's Specific Interest/Goal: "${context}".
      Write the detailed content for the lesson: "${lessonTitle}".
      
      Output MUST be a JSON object with a "content" array of blocks.
      Block types: "heading", "paragraph", "code", "mcq", "video".
      
      Include a field 'audioScriptHinglish' which is a ~100-word engaging summary 
      of this lesson in Hinglish (Hindi mixed with English technical terms) 
      suitable for a voice-over.

      CRITICAL: 
      1. Use the "code" block for examples (specify language like 'cpp' or 'python').
      2. The second block MUST be a "paragraph" providing an explanation of the concept.
      3. End with one "mcq" block to test knowledge. For "mcq", the "answer" MUST be the INTEGER INDEX of the correct option (0, 1, 2, or 3).
      4. Provide exactly one "video" block with a highly specific educational search query.
      5. Ensure the content is accurate for: ${lessonTitle}.
      
      Example:
      1. { "type": "heading", "text": "..." }
      2. { "type": "paragraph", "text": "..." }
      3. { "type": "code", "language": "javascript", "code": "..." }
      4. { "type": "video", "query": "..." }
      5. { "type": "mcq", "question": "...", "options": ["A", "B", "C", "D"], "answer": 0 }
      
      Return: { "content": [ { "type": "...", "text": "..." }, ... ], "audioScriptHinglish": "..."}
    `;

    const result = await ai.models.generateContent({
      model: "gemini-2.5-flash", // use the best cost / perf model here;
      contents: [{
        role: "user",
        parts: [{
          text: prompt,
        }],
        generationConfig: {
          responseMimeType: "application/json",
        }
      }]
    });

    return parseGeminiResponse(result);
  } catch (error) {
    console.error("Lesson Content Gen Error:", error);
    throw error;
  }
};