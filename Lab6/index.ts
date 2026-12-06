import type { Express } from "express";
import mongoose from "mongoose";
import TodoModel from "./Todo/model";

export default function Lab6(app: Express) {
  app.get("/lab6/status", (req, res) => {
    res.json({
      mongo: mongoose.connection.readyState === 1,
      DATABASE_CONNECTION_STRING: process.env.DATABASE_CONNECTION_STRING
        ? "configured"
        : "not set",
    });
  });

  app.get("/lab6/todos", async (req, res) => {
    const filter: Record<string, unknown> = {};
    if (req.query.completed !== undefined) {
      filter.completed = req.query.completed === "true";
    }
    const todos = await TodoModel.find(filter);
    res.json(todos);
  });

  app.get("/lab6/todos/:id", async (req, res) => {
    const todo = await TodoModel.findById(req.params.id);
    res.json(todo);
  });

  app.post("/lab6/todos", async (req, res) => {
    const todo = await TodoModel.create(req.body);
    res.json(todo);
  });

  app.put("/lab6/todos/:id", async (req, res) => {
    const todo = await TodoModel.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true });
    res.json(todo);
  });

  app.delete("/lab6/todos/:id", async (req, res) => {
    await TodoModel.findByIdAndDelete(req.params.id);
    res.sendStatus(200);
  });
}
