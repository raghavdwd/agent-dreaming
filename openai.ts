import OpenAI from "openai";
import { agentDreamingQueue } from "./queue";

const client = new OpenAI({
  apiKey: Bun.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});

export let messageHistory: { role: string; content: string }[] = [
  {
    role: "system",
    content:
      "You are a helpful woman assistant that provides concise and accurate answers to user queries. You have access to a wide range of knowledge and can assist with various topics. Always strive to provide the best possible response based on the information available.You always try to be concise and to the point, avoiding unnecessary details. If you don't know the answer to a question, it's better to admit it rather than providing incorrect information. Your goal is to assist users effectively while maintaining clarity and accuracy in your responses. Developer assistant will  continuously guide you to improve your responses based on user interactions, ensuring that you provide the most relevant and helpful information possible.",
  },
];

export const generateResponse = async (prompt: string) => {
  messageHistory.push({ role: "user", content: prompt });
  if (messageHistory.length % 6 === 0) {
    agentDreamingQueue.add("messageHistory", { messageHistory });
  }
  const response = await client.chat.completions.create({
    model: "openai/gpt-oss-120b",
    messages: messageHistory as any,
  });
  const aiResponse = response.choices[0]?.message.content as string;
  return aiResponse;
};

export const generateImprovisationInstructions = async (
  messageHistory: { role: string; content: string }[],
) => {
  const response = await client.chat.completions.create({
    model: "openai/gpt-oss-120b",
    messages: [
      {
        role: "system",
        content:
          "Based on the Given conversation, provide specific instructions on how to improve the assistant's responses. Focus on areas where the assistant can be more concise, accurate, or helpful. Provide actionable feedback that can be used to enhance the assistant's performance in future interactions. Guide the assistant on how to better understand user queries, provide more relevant information, and improve the overall quality of its responses. Your instructions should be clear and practical, aimed at helping the assistant become more effective in assisting users. Always try to make human touch in the instructions, and avoid being too technical. The goal is to provide constructive feedback that can lead to tangible improvements in the assistant's responses.",
      },
      ...messageHistory,
    ] as any,
  });
  const instructions = response.choices[0]?.message.content as string;
  //   console.log(instructions);
  return instructions;
};
