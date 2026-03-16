import Home from './Pages/Home';
import { Route, Routes } from 'react-router';
import Layout from './layout/Layout';
import AddStudent from './Pages/AddStudent';

function App() {

	return (
		<>
			<Routes>
				<Route element={<Layout />}>
					<Route path='/' element={<Home />} />
					<Route path='/add-student' element={<AddStudent />} />
				</Route>
			</Routes>
		</>
	)
}

export default App