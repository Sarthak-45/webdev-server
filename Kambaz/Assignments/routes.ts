import AssignmentsDao from "./dao";
export default function AssignmentRoutes(app) {
  const dao = AssignmentsDao();

  app.get("/api/courses/:courseId/assignments", async (req, res) => {
    const assignments = await dao.findAssignmentsForCourse(req.params.courseId);
    res.json(assignments);
  });

  app.post("/api/courses/:courseId/assignments", async (req, res) => {
    const assignment = await dao.createAssignment({ ...req.body, course: req.params.courseId });
    res.json(assignment);
  });

  app.put("/api/assignments/:assignmentId", async (req, res) => {
    const status = await dao.updateAssignment(req.params.assignmentId, req.body);
    res.json(status);
  });

  app.delete("/api/assignments/:assignmentId", async (req, res) => {
    const status = await dao.deleteAssignment(req.params.assignmentId);
    res.json(status);
  });
}
