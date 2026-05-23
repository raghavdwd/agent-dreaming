import readline from "readline";
import { generateResponse } from "./openai";
import { worker } from "./worker";

// console.log("Hello via Bun!");

// Create interface for input/output
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

//worker event listener
worker.on("completed", (job) => {
  console.log(`Job with id ${job.id} has been completed`);
});

worker.on("failed", (job, err) => {
  console.error(`Job with id ${job?.id} has failed with error: ${err.message}`);
});

// Ask a question and handle the response
const ask = () => {
  rl.question("User: ", async (userInput) => {
    const response = await generateResponse(userInput);
    console.log("AI:", response);
    ask();
  });
};

ask();

// Handle application exit
rl.on("close", () => {
  console.log("Goodbye!");
  process.exit(0);
});
