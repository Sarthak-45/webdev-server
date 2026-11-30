import type { Express, Request, Response } from "express";

const assignment = {
  id: 1,
  title: "NodeJS Assignment",
  description: "Create a NodeJS server with ExpressJS",
  due: "2021-10-10",
  completed: false,
  score: 0,
};

const module = {
  id: "m1",
  name: "Introduction to Node.js",
  description: "Learn Express HTTP routes",
  course: "CS5610",
};

export default function WorkingWithRemoteObjects(app: Express) {
  const getAssignment = (req: Request, res: Response) => {
    res.json(assignment);
  };
  const getAssignmentTitle = (req: Request, res: Response) => {
    res.json(assignment.title);
  };
  const setAssignmentTitle = (req: Request, res: Response) => {
    const { newTitle } = req.params;
    assignment.title = newTitle;
    res.json(assignment);
  };
  const setAssignmentScore = (req: Request, res: Response) => {
    const { newScore } = req.params;
    assignment.score = parseFloat(newScore);
    res.json(assignment);
  };
  const setAssignmentCompleted = (req: Request, res: Response) => {
    const { newCompleted } = req.params;
    assignment.completed = newCompleted === "true";
    res.json(assignment);
  };

  const getModule = (req: Request, res: Response) => {
    res.json(module);
  };
  const getModuleName = (req: Request, res: Response) => {
    res.json(module.name);
  };
  const setModuleName = (req: Request, res: Response) => {
    const { newName } = req.params;
    module.name = newName;
    res.json(module);
  };
  const setModuleDescription = (req: Request, res: Response) => {
    const { newDescription } = req.params;
    module.description = newDescription;
    res.json(module);
  };

  app.get("/lab5/assignment/title/:newTitle", setAssignmentTitle);
  app.get("/lab5/assignment/score/:newScore", setAssignmentScore);
  app.get("/lab5/assignment/completed/:newCompleted", setAssignmentCompleted);
  app.get("/lab5/assignment/title", getAssignmentTitle);
  app.get("/lab5/assignment", getAssignment);

  app.get("/lab5/module/name/:newName", setModuleName);
  app.get("/lab5/module/description/:newDescription", setModuleDescription);
  app.get("/lab5/module/name", getModuleName);
  app.get("/lab5/module", getModule);
}
