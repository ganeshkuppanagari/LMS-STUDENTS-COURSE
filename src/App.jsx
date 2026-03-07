import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useState } from 'react'
import Navbar from './components/Navbar'
import Courses from './pages/Courses'
import CourseDetails from './pages/CourseDetails'
import Login from './pages/Login'

export default function App() {
    const [user, setUser] = useState(() => {
        try { return JSON.parse(localStorage.getItem('lf_user')) || null } catch { return null }
    })

    const handleLogin = (userData) => {
        localStorage.setItem('lf_user', JSON.stringify(userData))
        setUser(userData)
    }

    const handleLogout = () => {
        localStorage.removeItem('lf_user')
        setUser(null)
    }

    return (
        <BrowserRouter>
            {user ? (
                <div className="min-h-screen bg-dark-300 flex flex-col">
                    <Navbar user={user} onLogout={handleLogout} />
                    <main className="flex-1">
                        <Routes>
                            <Route path="/" element={<Courses user={user} />} />
                            <Route path="/course/:id" element={<CourseDetails />} />
                            <Route path="/login" element={<Navigate to="/" replace />} />
                            <Route path="*" element={<Navigate to="/" replace />} />
                        </Routes>
                    </main>
                </div>
            ) : (
                <Routes>
                    <Route path="/login" element={<Login onLogin={handleLogin} />} />
                    <Route path="*" element={<Navigate to="/login" replace />} />
                </Routes>
            )}
        </BrowserRouter>
    )
}
