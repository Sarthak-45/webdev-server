import ModulesDao from "./dao";
export default function ModuleRoutes(app, db) {
  const dao = ModulesDao(db);
  app.get("/api/courses/:courseId/modules", (req, res) => {
    res.json(dao.findModulesForCourse(req.params.courseId));
  });
}
