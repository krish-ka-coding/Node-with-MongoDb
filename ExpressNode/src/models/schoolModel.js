import mongoose from "mongoose";

const schoolSchema = mongoose.Schema({
    schoolName: String,

    studentName: String,
    studentNumber: Number,
    studentPhone: Number,
    studentAge: Number,
    studentAddress: String,
    studentFatherName: String,
    studentMotherName: String,
    studentFatherNumber: Number,
    studentMotherNumber: Number,
    studentEmailAddress: String,
    studentFatherEmailAddress: String,
    studentMotherEmailAddress: String,
});

const studentModel = mongoose.model("students", studentSchema);

export default studentModel;