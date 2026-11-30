import type { Express, Request, Response } from "express";

let todos = [
  { id: 1, title: "Task 1", completed: false, description: "" },
  { id: 2, title: "Task 2", completed: true,  description: "" },
  { id: 3, title: "Task 3", completed: false, description: "" },
  { id: 4, title: "Task 4", completed: true,  description: "" },
];

export default function WorkingWithRemoteArrays(app: Express) {
  const getTodos = (req: Request, res: Response) => {
    const { completed } = req.query;
    if (completed !== undefined) {
      const completedBool = completed === "true";
      res.json(todos.filter((t) => t.completed === completedBool));
      return;
    }
    res.json(todos);
  };
  const getTodoById = (req: Request, res: Response) => {
    const { id } = req.params;
    const todo = todos.find((t) => t.id === parseInt(id));
    res.json(todo);
  };
  const createNewTodo = (req: Request, res: Response) => {
    const newTodo = { id: new Date().getTime(), title: "New Task", completed: false, description: "" };
    todos.push(newTodo);
    res.json(todos);
  };
  const removeTodo = (req: Request, res: Response) => {
    const { id } = req.params;
    const todoIndex = todos.findIndex((t) => t.id === parseInt(id));
    todos.splice(todoIndex, 1);
    res.json(todos);
  };
  const updateTodoTitle = (req: Request, res: Response) => {
    const { id, title } = req.params;
    const todo = todos.find((t) => t.id === parseInt(id));
    if (todo) todo.title = title;
    res.json(todos);
  };
  const updateTodoCompleted = (req: Request, res: Response) => {
    const { id, completed } = req.params;
    const todo = todos.find((t) => t.id === parseInt(id));
    if (todo) todo.completed = completed === "true";
    res.json(todos);
  };
  const updateTodoDescription = (req: Request, res: Response) => {
    const { id, description } = req.params;
    const todo = todos.find((t) => t.id === parseInt(id));
    if (todo) todo.description = description;
    res.json(todos);
  };

  const createTodoWithBody = (req: Request, res: Response) => {
    const newTodo = { id: new Date().getTime(), completed: false, description: "", ...req.body };
    todos.push(newTodo);
    res.json(newTodo);
  };
  const deleteTodoById = (req: Request, res: Response) => {
    const { id } = req.params;
    const index = todos.findIndex((t) => t.id === parseInt(id));
    if (index === -1) {
      res.status(404).json({ message: `Todo with id ${id} not found` });
      return;
    }
    todos.splice(index, 1);
    res.json(todos);
  };
  const updateTodoById = (req: Request, res: Response) => {
    const { id } = req.params;
    const index = todos.findIndex((t) => t.id === parseInt(id));
    if (index === -1) {
      res.status(404).json({ message: `Todo with id ${id} not found` });
      return;
    }
    todos[index] = { ...todos[index], ...req.body };
    res.json(todos[index]);
  };

  app.get("/lab5/todos/create", createNewTodo);
  app.get("/lab5/todos/:id/title/:title", updateTodoTitle);
  app.get("/lab5/todos/:id/completed/:completed", updateTodoCompleted);
  app.get("/lab5/todos/:id/description/:description", updateTodoDescription);
  app.get("/lab5/todos/:id/delete", removeTodo);
  app.get("/lab5/todos/:id", getTodoById);
  app.get("/lab5/todos", getTodos);
  app.post("/lab5/todos", createTodoWithBody);
  app.delete("/lab5/todos/:id", deleteTodoById);
  app.put("/lab5/todos/:id", updateTodoById);
}
