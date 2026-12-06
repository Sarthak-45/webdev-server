import model from "./model";
export default function EnrollmentsDao() {
  async function findCoursesForUser(userId) {
    const enrollments = await model.find({ user: userId }).populate("course");
    return enrollments.map((e) => e.course);
  }
  function enrollUserInCourse(userId, courseId) {
    return model.create({ _id: `${userId}-${courseId}`, user: userId, course: courseId });
  }
  function unenrollUserFromCourse(userId, courseId) {
    return model.deleteOne({ user: userId, course: courseId });
  }
  function unenrollAllUsersFromCourse(courseId) {
    return model.deleteMany({ course: courseId });
  }
  return { findCoursesForUser, enrollUserInCourse, unenrollUserFromCourse, unenrollAllUsersFromCourse };
}
