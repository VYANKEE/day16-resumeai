// Ab humein yahan OpenAI SDK ki zaroorat nahi hai
// Hum seedha apne backend ko call karenge

export const analyzeResume = async (resumeText) => {
  try {
    const response = await fetch('/api/analyze', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ resumeText }),
    });

    if (!response.ok) {
      throw new Error('Server error');
    }

    const data = await response.json();
    return data.result;

  } catch (error) {
    console.error("AI Error:", error);
    throw error;
  }
};