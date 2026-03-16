import { useEffect, useState } from 'react'
import studentService from '../Services/studentService';
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from "@headlessui/react";
import { ExclamationTriangleIcon } from "@heroicons/react/24/outline";

const Home = () => {
    const [open, setOpen] = useState(false);
    const [students, setStudents] = useState([]);
    const [name, setName] = useState("");
    const [age, setAge] = useState("");
    const [email, setEmail] = useState("");


    const getUser = async () => {
        let data = await studentService.getStudents();
        setStudents(data.studentData);
    }

    const deleteStudent = async (id) => {
        await studentService.deleteStudents(id);
        getUser();
    }

    const editStudent = async (id) => {
        let data = await studentService.getOneStudent(id);
        console.log(data);
        
        setName(data.studentData.name);
        setAge(data.studentData.age);
        setEmail(data.studentData.email);
        setOpen(true);
    }

    const handleEdit = () => {
        setOpen(false);
    }

    useEffect(() => {
        getUser()
    }, [])
    return (
        <div
            className='text-white flex justify-center overflow-x-hidden items-center py-10'>
            <Dialog open={open} onClose={setOpen} className="relative w-1/2 z-10">
                <DialogBackdrop className="fixed inset-0 bg-black/50" />

                <div className="fixed inset-0 flex items-center justify-center p-4">
                    <DialogPanel className="bg-gray-800 rounded-lg p-6 max-w-md text-white">

                        <div className="flex items-start gap-3">

                            <div>
                                <DialogTitle className="text-lg font-semibold">
                                    Edit Student
                                </DialogTitle>
                                <input type="text" className='rounded-lg border px-2 py-3 text-white mb-5 w-full' placeholder='Name' value={name} onChange={(e) => setName(e.target.value)} />
                                <input type="text" className='rounded-lg border px-2 py-3 text-white mb-5 w-full' placeholder='Age' value={age} onChange={(e) => setAge(e.target.value)} />
                                <input type="text" className='rounded-lg border px-2 py-3 text-white mb-5 w-full' placeholder='Email' value={email} onChange={(e) => setEmail(e.target.value)} />
                            </div>
                        </div>

                        <div className="flex justify-end gap-3 mt-6">
                            <button
                                onClick={() => setOpen(false)}
                                className="px-4 py-2 rounded bg-gray-600 hover:bg-gray-500"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={() => handleEdit(false)}
                                className="px-4 py-2 rounded bg-red-500 hover:bg-red-400"
                            >
                                Edit
                            </button>
                        </div>

                    </DialogPanel>
                </div>
            </Dialog>
            <table className="w-1/2 border-collapse border border-gray-400 bg-white text-sm dark:border-gray-500 dark:bg-gray-800">
                <thead className="bg-gray-50 dark:bg-gray-700">
                    <tr>
                        <th className="w-1/2 border border-white p-4 text-left font-semibold text-gray-900 dark:text-gray-200">Name</th>
                        <th className="w-1/2 border border-white p-4 text-left font-semibold text-gray-900 dark:text-gray-200">Age</th>
                        <th className="w-1/2 border border-white p-4 text-left font-semibold text-gray-900 dark:text-gray-200">Email</th>
                        <th className="w-1/2 border border-white p-4 text-left font-semibold text-gray-900 dark:text-gray-200">Action</th>
                    </tr>
                </thead>
                <tbody className='text-white'>
                    {
                        students.map((student) => {
                            return (
                                <tr key={student._id}>
                                    <td className="border p-4 border-white dark:text-white">{student.name}</td>
                                    <td className="border p-4 border-white dark:text-white">{student.age}</td>
                                    <td className="border p-4 border-white dark:text-white">{student.email}</td>
                                    <td className="border flex gap-2 p-4 border-white dark:text-white">
                                        <button
                                            onClick={() => deleteStudent(student._id)}
                                            className='cursor-pointer transition duration-300 hover:bg-red-500 text-white hover:border-red-500 px-5 py-3 rounded-xl'>
                                            Delete
                                        </button>
                                        <button
                                            onClick={() => editStudent(student._id)}
                                            className='cursor-pointer transition duration-300 hover:bg-red-500 text-white hover:border-red-500 px-5 py-3 rounded-xl'>
                                            Edit
                                        </button>
                                    </td>
                                </tr>
                            )
                        })
                    }
                </tbody>
            </table>
        </div>
    )
}

export default Home