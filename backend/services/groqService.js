import Groq from "groq-sdk";
import dotenv from "dotenv";
dotenv.config();

const client = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function groqChat(messages) {
  const resp = await client.chat.completions.create({
    model: process.env.GROQ_MODEL || "llama-3.3-70b-versatile",
    messages,
    temperature: 0,
  });

  console.log("GROQ RAW RESP =", JSON.stringify(resp, null, 2));

  return resp?.choices?.[0]?.message?.content || "";
}
