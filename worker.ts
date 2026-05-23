import { Worker } from "bullmq";
import IORedis from "ioredis";
import {
  generateImprovisationInstructions,
  generateResponse,
  messageHistory,
} from "./openai";

const connection = new IORedis({ maxRetriesPerRequest: null });

export const worker = new Worker(
  "agent-dreaming",
  async (job) => {
    //process message history and generate response
    const improvedResponse = await generateImprovisationInstructions(
      job.data.messageHistory,
    );
    // console.log("Improved Response:", improvedResponse);
    messageHistory.push({ role: "developer", content: improvedResponse });
  },
  { connection },
);
