import express from "express";
const router = express.Router();
import studentController from "../controllers/studentController.js";

router.get("/getStudents", studentController.getStudents);
router.post("/postStudents", studentController.postStudents);
router.delete("/deleteStudents", studentController.deleteStudents);
router.put("/editStudents", studentController.editStudents);
router.get("/getStudent/:id", studentController.getOneStudent);

export default router;