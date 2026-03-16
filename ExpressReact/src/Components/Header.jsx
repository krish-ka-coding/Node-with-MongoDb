import React from 'react'
import { NavLink } from 'react-router'

const Header = () => {
    return (
        <div>
            <nav className='text-xl px-5 py-2 flex justify-around items-center font-medium bg-white/20 backdrop-blur-sm'>
                <NavLink to="/" end
                    className={({ isActive }) =>
                        isActive ? "text-blue-500" : "text-white hover:text-yellow-500 cursor-pointer transition duration-300"
                    }
                >
                    Home
                </NavLink>
                <NavLink to="/add-student" end
                    className={({ isActive }) =>
                        isActive ? "text-blue-500" : "text-white hover:text-yellow-500 cursor-pointer transition duration-300"
                    }
                >
                    Add Student
                </NavLink>
            </nav>
        </div>
    )
}

export default Header
