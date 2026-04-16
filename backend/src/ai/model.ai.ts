import { ChatGoogle } from "@langchain/google";
import { ChatCohere } from "@langchain/cohere";
import { ChatMistralAI } from "@langchain/mistralai";
import config from "../config/config.js";

export const geminiModel = new ChatGoogle({
    model : "gemini-2.5-flash",
    apiKey : config.GEMINI_API_KEY
})

export const mistralModel= new ChatMistralAI({
    model : "open-mistral-7b",
    apiKey : config.MISTRAL_API_KEY
})

export const cohereModel= new ChatCohere({
    model : "command-xlarge-nightly",
    apiKey : config.COHERE_API_KEY
})