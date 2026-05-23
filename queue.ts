// queue.js
import { Queue } from "bullmq";

export const agentDreamingQueue = new Queue("agent-dreaming", {
  connection: {
    host: "localhost",
    port: 6379,
  },
});
