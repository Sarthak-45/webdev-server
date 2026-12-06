import db from "./Database";
import UserModel from "./Users/model";
import CourseModel from "./Courses/model";
import ModuleModel from "./Modules/model";
import AssignmentModel from "./Assignments/model";
import EnrollmentModel from "./Enrollments/model";

async function seedCollection(Model: any, data: any[]) {
  try {
    if ((await Model.countDocuments()) === 0) {
      await Model.insertMany(data, { ordered: false });
    }
  } catch (e) {
    // ignore duplicate key or validation errors during seed
  }
}

export async function seedDatabase() {
  await seedCollection(UserModel, db.users);
  await seedCollection(CourseModel, db.courses);
  await seedCollection(ModuleModel, db.modules);
  await seedCollection(AssignmentModel, db.assignments);
  await seedCollection(EnrollmentModel, db.enrollments);
}
