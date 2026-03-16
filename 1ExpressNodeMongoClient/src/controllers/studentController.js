import db from "../config/mongodb.js";
import { ObjectId } from "mongodb";

class studentController {

    async getStudents(req, resp) {
        try {
            const collectResult = db.collection("students");
            const result = await collectResult.find().toArray();
            resp.send({ status: true, studentData: result, message: "Student data fetched successfully" });
        } catch (error) {
            console.log(error);
            resp.send({ status: false, message: "Something went wrong" });
        }
    }

    async postStudents(req, resp) {
        try {
            let payLoadData = req.body;
            console.log(payLoadData);
            const collectResult = db.collection("students");
            const result = await collectResult.insertOne(payLoadData);
            console.log(result);
            resp.send({ status: result.acknowledged, data: result, message: "Student data added successfully" });
        } catch (error) {
            console.log(error);
            resp.send({ status: false, message: "Something went wrong" });
        }
    }

    async deleteStudents(req, resp) {
        try {
            const id = req.body.id;
            const collectResult = db.collection("students");
            const result = await collectResult.deleteOne({ _id: new ObjectId(id) });
            resp.send({ status: result.acknowledged, data: result, message: "Student data deleted successfully" });
        } catch (error) {
            console.log(error);
            resp.send({ status: false, message: "Something went wrong" });
        }
    }

    async editStudents(req, resp) {
        try {
            const id = req.body.id;
            const { name, age, email } = req.body;
            const payLoadData = { name: name, age: age, email: email };
            const collectResult = db.collection("students");
            const result = await collectResult.updateOne({ _id: new ObjectId(id) }, { $set: payLoadData });
            console.log(result.acknowledged);
            resp.send({ status: result.acknowledged, data: result, message: "Student data updated successfully" });
        } catch (error) {
            console.log(error);
            resp.send({ status: false, message: "Something went wrong" });
        }
    }

    async getOneStudent(req, resp) {
        try {
            const id = req.params.id;
            const collectResult = db.collection("students");
            const result = await collectResult.findOne({ _id: new ObjectId(id) });
            resp.send({ status: true, studentData: result, message: "Student data fetched successfully" });
        } catch (error) {
            console.log(error);
            resp.send({ status: false, message: "Something went wrong" });
        }
    }
}


export default new studentController();