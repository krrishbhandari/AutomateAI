// config/langgraph-checkpointer.js

import mongoose from "mongoose";
import { MongoClient } from "mongodb";
import { MongoDBSaver } from "@langchain/langgraph-checkpoint-mongodb";

let mongoClient;
let checkpointer;

export const getCheckpointer = async () => {
  if (checkpointer) {
    return checkpointer;
  }

  // Reuse Mongoose's already-connected MongoClient to avoid a redundant
  // mongodb+srv DNS SRV lookup and second connection pool.
  if (mongoose.connection.readyState === 1) {
    const client = mongoose.connection.getClient();
    checkpointer = new MongoDBSaver({ client });
    return checkpointer;
  }

  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is not configured.");
  }

  const client = new MongoClient(process.env.MONGODB_URI, {
    family: 4,
    serverSelectionTimeoutMS: 10000,
  });

  await client.connect();
  mongoClient = client;

  checkpointer = new MongoDBSaver({
    client: mongoClient,
  });

  return checkpointer;
};