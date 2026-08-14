import "reflect-metadata";
import { ExpressAdapter } from "@nestjs/platform-express";
import express, { Express } from "express";
import { createApp } from "../src/create-app";

const expressApp = express();
let bootstrapPromise: Promise<Express> | undefined;

async function bootstrap(): Promise<Express> {
  const app = await createApp(new ExpressAdapter(expressApp));
  await app.init();
  return expressApp;
}

export default async function handler(req: any, res: any) {
  if (!bootstrapPromise) {
    bootstrapPromise = bootstrap();
  }
  const server = await bootstrapPromise;
  server(req, res);
}
