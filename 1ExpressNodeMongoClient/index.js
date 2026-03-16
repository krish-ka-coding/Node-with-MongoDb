// import require from "require"

import "./src/app.js";

// import express from "express";
// import mongoose from "mongoose";
// import studentModel from "./model/studentModel.js";

// const app = express();

// app.use(express.json());
// await mongoose.connect("mongodb+srv://krishkrsah:AZws7IX9DB2oqCZ7@cluster0.xjgshti.mongodb.net/?appName=Cluster0/school").then(() => {
//     console.log("connected :)");
// });
// // Routes
// app.get("/", async (req, resp) => {
//     const studentData = await studentModel.find();
//     resp.send({ studentData: studentData });
// })
// app.post("/save", async (req, resp) => {
//     console.log(req.body);
//     const { name, age, email } = req.body;

//     if (!req.body || !name || !age || !email) {
//         return resp.status(400).send({
//             message: "Please provide all required fields: name, age, and email. :(",
//             success: false,
//             storedInfo: null,
//         });
//     } else {
//         const studentData = await studentModel.create(req.body);
//         resp.send({
//             message: "data saved successfully. Now you can check the database. ^__^ :)",
//             success: true,
//             storedInfo: studentData,
//         });
//     }
// })

// app.put("/update/:id", async (req, resp) => {
//     console.log(req.body);
//     const id = req.params.id;

//     const studentData = await studentModel.findByIdAndUpdate(id, {
//         ...req.body
//     });

//     resp.send({
//         message: "data updated successfully. Now you can check the database. ^__^ :)",
//         success: true,
//         info: studentData,
//     });
// })

// app.delete("/delete/:id", async (req, resp) => {
//     const id = req.params.id;

//     const studentData = await studentModel.findByIdAndDelete(id);

//     resp.send({
//         message: "data deleted successfully. Now you can check the database. ^__^ :)",
//         success: true,
//         info: studentData,
//     });
// })


// app.listen(3200, () => {
//     console.log("Server is running on port 3200");
// });