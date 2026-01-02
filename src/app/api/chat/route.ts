import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { message, system_prompt, knowledge_base } = await request.json();

    const apiKey = process.env.GEMINI_API_KEY || "";
    if (!apiKey) {
      return NextResponse.json({ reply: "API Key not configured. Please set GEMINI_API_KEY in your env!" });
    }
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

    const fullPrompt = `
      System Role & Instructions:
      ${system_prompt}
      
      Company Knowledge Base & Context:
      ---
      ${knowledge_base}
      ---
      
      User Question: ${message}
      
      Please provide a professional, helpful response based strictly on the instructions and knowledge base. Keep answers short, direct, and conversational.
    `;

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: fullPrompt,
              },
            ],
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Gemini API Error details:", errorText);
      return NextResponse.json({ reply: "I'm experiencing an API error right now. Please message Thanuj directly at maligithanuj@gmail.com!" });
    }

    const data = await response.json();
    const replyText = data.candidates?.[0]?.content?.parts?.[0]?.text || "I'm sorry, I could not generate a response. Please email maligithanuj@gmail.com.";

    return NextResponse.json({ reply: replyText.trim() });
  } catch (error) {
    console.error("Error in AI chat route:", error);
    return NextResponse.json({ reply: "Server error processing query. Please contact Thanuj at maligithanuj@gmail.com!" });
  }
}
