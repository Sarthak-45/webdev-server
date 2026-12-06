import db from "./Database";
import UserModel from "./Users/model";
import CourseModel from "./Courses/model";
import ModuleModel from "./Modules/model";
import AssignmentModel from "./Assignments/model";
import EnrollmentModel from "./Enrollments/model";

export async function seedDatabase() {
  if ((await UserModel.countDocuments()) === 0) {
    await UserModel.insertMany(db.users);
  }
  if ((await CourseModel.countDocuments()) === 0) {
    await CourseModel.insertMany(db.courses);
  }
  if ((await ModuleModel.countDocuments()) === 0) {
    await ModuleModel.insertMany(db.modules);
  }
  if ((await AssignmentModel.countDocuments()) === 0) {
    await AssignmentModel.insertMany(db.assignments);
  }
  if ((await EnrollmentModel.countDocuments()) === 0) {
    await EnrollmentModel.insertMany(db.enrollments);
  }
}
