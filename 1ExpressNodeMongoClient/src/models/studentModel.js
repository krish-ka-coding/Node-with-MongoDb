import mongoose from "mongoose";
// import studentSchema from "../schema/studentSchema.js";
const studentSchema = mongoose.Schema({
    name: String,
    age: Number,
    email: String
});


const studentModel = mongoose.model("students", studentSchema);

export default studentModel;