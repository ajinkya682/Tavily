import dotenv from "dotenv";
dotenv.config();

import { tavily } from "@tavily/core";

const tvly = tavily({ apiKey: process.env.TAVILY_API_KEY });

const response = await tvly.search("What is the capital of India?");

console.log(response);
