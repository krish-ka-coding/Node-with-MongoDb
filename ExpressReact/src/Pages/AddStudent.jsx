import { useState } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import studentService from '../Services/studentService';

const AddStudent = () => {
    const [name, setName] = useState("");
    const [age, setAge] = useState("");
    const [email, setEmail] = useState("");
    const postUser = async (e) => {
        e.preventDefault();   // important
        if (!name || !age || !email) {
            toast.error("Please fill all the fields");
            return;
        }
        else {
            let payLoadData = {
                name: name,
                age: age,
                email: email,
            }
            let result = await studentService.postStudents(payLoadData);
            if (result.status) {
                toast.success("Student added successfully");
                setName("");
                setAge("");
                setEmail("");
            }
            else {
                toast.error(`${result.message}`);
            }
        }
    }

    return (
        <div className='text-white flex justify-center items-center h-screen overflow-hidden'>

            <ToastContainer position="top-left" />

            <div className='bg-white/70 items-center justify-center backdrop-blur-md flex py-5 h-[auto] w-2/5 rounded-2xl'>
                <form className='flex w-1/2 flex-col gap-5' onSubmit={postUser}>
                    <div className='flex flex-col gap-3'>
                        <label htmlFor="name" className='text-black text-xl'>Student Name:</label>
                        <input className='rounded-lg border px-2 py-3 text-black' id='name' type="text" placeholder='Name' value={name} onChange={(e) => setName(e.target.value)} />
                    </div>
                    <div className='flex flex-col gap-3'>
                        <label htmlFor="age" className='text-black text-xl'>Student Age:</label>
                        <input className='rounded-lg border px-2 py-3 text-black' id='age' type="text" placeholder='Age' value={age} onChange={(e) => setAge(e.target.value)} />
                    </div>
                    <div className='flex flex-col gap-3'>
                        <label htmlFor="email" className='text-black text-xl'>Student Email:</label>
                        <input className='rounded-lg border px-2 py-3 text-black' id='email' type="text" placeholder='Email' value={email} onChange={(e) => setEmail(e.target.value)} />
                    </div>
                    <div className='flex flex-col gap-3'>
                        <label htmlFor="email" className='text-black text-xl'>Student Email (optinal):</label>
                        <input className='rounded-lg border px-2 py-3 text-black' id='email' type="text" placeholder='Email' value={email} onChange={(e) => setEmail(e.target.value)} />
                    </div>
                    <div className='flex flex-col gap-3'>
                        <label htmlFor="email" className='text-black text-xl'>Father's Email:</label>
                        <input className='rounded-lg border px-2 py-3 text-black' id='email' type="text" placeholder='Email' value={email} onChange={(e) => setEmail(e.target.value)} />
                    </div>
                    <div className='flex flex-col gap-3'>
                        <label htmlFor="email" className='text-black text-xl'>Mother's Email:</label>
                        <input className='rounded-lg border px-2 py-3 text-black' id='email' type="text" placeholder='Email' value={email} onChange={(e) => setEmail(e.target.value)} />
                    </div>
                    <div className='flex flex-col gap-3'>
                        <label htmlFor="email" className='text-black text-xl'>Father's Phone Number:</label>
                        <input className='rounded-lg border px-2 py-3 text-black' id='email' type="text" placeholder='Email' value={email} onChange={(e) => setEmail(e.target.value)} />
                    </div>
                    <div className='flex flex-col gap-3'>
                        <label htmlFor="email" className='text-black text-xl'>Mother's Phone Number (optinal):</label>
                        <input className='rounded-lg border px-2 py-3 text-black' id='email' type="text" placeholder='Email' value={email} onChange={(e) => setEmail(e.target.value)} />
                    </div>
                    <div className='flex flex-col gap-3'>
                        <label htmlFor="email" className='text-black text-xl'>Email:</label>
                        <input className='rounded-lg border px-2 py-3 text-black' id='email' type="text" placeholder='Email' value={email} onChange={(e) => setEmail(e.target.value)} />
                    </div>
                    <div className='flex flex-col gap-3'>
                        <label htmlFor="email" className='text-black text-xl'>Email:</label>
                        <input className='rounded-lg border px-2 py-3 text-black' id='email' type="text" placeholder='Email' value={email} onChange={(e) => setEmail(e.target.value)} />
                    </div>
                    <div className='flex flex-col'>
                        <button type='submit' className='rounded-lg border px-2 py-3 cursor-pointer transition duration-300 hover:bg-blue-500 hover:text-white text-black'>Add Student</button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default AddStudent