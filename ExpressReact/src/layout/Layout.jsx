import Header from '../Components/Header'
import { Outlet } from 'react-router'

const Layout = () => {
    return (
        <div className='bg-black'>
            <Header />
            <div className='min-h-screen'>
                <Outlet />
            </div>
        </div>
    )
}

export default Layout
