export default function ModulesDao(db) {
  const findModulesForCourse = (courseId: string) =>
    db.modules.filter((m) => m.course === courseId);
  return { findModulesForCourse };
}
