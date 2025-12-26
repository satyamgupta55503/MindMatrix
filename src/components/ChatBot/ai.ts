export async function getAIResponse(message: string) {
    try {
      const res = await fetch(
        "https://api-inference.huggingface.co/models/gpt2",
        {
          method: "POST",
          headers: {
            "Authorization": "Bearer YOUR_HUGGINGFACE_API_KEY",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ inputs: message }),
        }
      );
  
      const data = await res.json();
      return data?.[0]?.generated_text || "I'm not sure, but I can help you find out!";
    } catch (err) {
      console.error(err);
      return "Sorry, something went wrong while thinking!";
    }
  }
  