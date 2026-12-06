import { v4 as uuidv4 } from "uuid";
import model from "./model";
export default function AssignmentsDao() {
  const findAssignmentsForCourse = (courseId: string) =>
    model.find({ course: courseId });
  const createAssignment = (assignment: any) =>
    model.create({ _id: uuidv4(), ...assignment });
  const updateAssignment = (assignmentId: string, assignment: any) =>
    model.updateOne({ _id: assignmentId }, { $set: assignment });
  const deleteAssignment = (assignmentId: string) =>
    model.deleteOne({ _id: assignmentId });
  return { findAssignmentsForCourse, createAssignment, updateAssignment, deleteAssignment };
}
