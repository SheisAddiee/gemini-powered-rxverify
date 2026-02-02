import { GEMINI_API_KEY } from '@env';

const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`;

export const analyzeImage = async (base64Image) => {
  try {
    const requestBody = {
      contents: [{
        parts: [
          {
            text: "Extract the medicine/drug name from this image. Only return the medicine name in lowercase, nothing else. If you can't find a clear medicine name, return 'unknown'."
          },
          {
            inline_data: {
              mime_type: "image/jpeg",
              data: base64Image
            }
          }
        ]
      }]
    };

    const response = await fetch(GEMINI_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody)
    });

    const data = await response.json();
    
    if (data.candidates && data.candidates[0]?.content?.parts?.[0]?.text) {
      const extractedText = data.candidates[0].content.parts[0].text.trim().toLowerCase();
      return extractedText;
    }
    
    return 'unknown';
  } catch (error) {
    console.error('Gemini API Error:', error);
    return 'error';
  }
};