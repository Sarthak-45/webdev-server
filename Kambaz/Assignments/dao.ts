export default function AssignmentsDao(db) {
  const findAssignmentsForCourse = (courseId: string) =>
    db.assignments.filter((a) => a.course === courseId);
  return { findAssignmentsForCourse };
}
