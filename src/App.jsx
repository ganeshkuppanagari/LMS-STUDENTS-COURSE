import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Courses from './pages/Courses'
import CourseDetails from './pages/CourseDetails'

export default function App() {
    return (
        <BrowserRouter>
            <div className="min-h-screen bg-dark-300 flex flex-col">
                <Navbar />
                <main className="flex-1">
                    <Routes>
                        <Route path="/" element={<Courses />} />
                        <Route path="/course/:id" element={<CourseDetails />} />
                    </Routes>
                </main>
            </div>
        </BrowserRouter>
    )
}
