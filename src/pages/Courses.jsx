import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import CourseCard from '../components/CourseCard'
import { CardSkeleton } from '../components/Skeletons'
import { BookOpen, AlertCircle, RefreshCw, Sparkles } from 'lucide-react'

// ── Fallback demo data (shown when Supabase is not yet configured) ────────────
const DEMO_COURSES = [
    {
        id: 'demo-1',
        title: 'Complete Web Development Bootcamp 2024',
        description: 'Learn HTML, CSS, JavaScript, React, Node.js and more. Build 16+ projects from scratch.',
        thumbnail_url: 'https://images.unsplash.com/photo-1593720219276-0b1eacd0aef4?w=640&q=80',
        instructor_name: 'Angela Yu',
    },
    {
        id: 'demo-2',
        title: 'Python for Data Science & Machine Learning',
        description: 'Use Python for Data Science and Machine Learning. NumPy, Pandas, Seaborn, Matplotlib, Scikit-Learn and more.',
        thumbnail_url: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=640&q=80',
        instructor_name: 'Jose Portilla',
    },
    {
        id: 'demo-3',
        title: 'React – The Complete Guide (Hooks, Router, Redux)',
        description: 'Dive in and learn React JS from scratch! Learn React, Hooks, Redux, React Router, Next.js and much more.',
        thumbnail_url: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=640&q=80',
        instructor_name: 'Maximilian Schwarzmüller',
    },
    {
        id: 'demo-4',
        title: 'The Complete JavaScript Course 2024',
        description: 'The modern JavaScript course for everyone! Master JavaScript with projects, challenges and theory.',
        thumbnail_url: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=640&q=80',
        instructor_name: 'Jonas Schmedtmann',
    },
    {
        id: 'demo-5',
        title: 'UI/UX Design Masterclass with Figma',
        description: 'Go from beginner to expert in UI/UX design. Create stunning designs and prototypes in Figma.',
        thumbnail_url: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=640&q=80',
        instructor_name: 'Daniel Scott',
    },
    {
        id: 'demo-6',
        title: 'AWS Certified Solutions Architect – Associate',
        description: 'Prepare for AWS certification. Learn cloud computing fundamentals and architecture best practices.',
        thumbnail_url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=640&q=80',
        instructor_name: 'Stephane Maarek',
    },
]

// ── Component ─────────────────────────────────────────────────────────────────
export default function Courses({ user }) {
    const [courses, setCourses] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [isDemo, setIsDemo] = useState(false)

    const fetchCourses = async () => {
        setLoading(true)
        setError(null)
        setIsDemo(false)

        try {
            const { data, error: sbError } = await supabase.from('courses').select('*').order('created_at', { ascending: false })

            if (sbError) throw sbError

            if (!data || data.length === 0) {
                // No data yet — show demo
                setCourses(DEMO_COURSES)
                setIsDemo(true)
            } else {
                setCourses(data)
            }
        } catch (err) {
            console.error('Supabase error:', err)
            // If Supabase is not configured yet, fall back to demo data
            setCourses(DEMO_COURSES)
            setIsDemo(true)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => { fetchCourses() }, [])

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

            {/* ── Hero banner ──────────────────────────────────────────── */}
            <div className="relative rounded-3xl overflow-hidden mb-10
                      bg-gradient-to-br from-brand-900/60 via-dark-100 to-dark-300
                      border border-brand-500/20 px-8 py-10 sm:px-12">
                {/* Decorative glow */}
                <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full
                        bg-brand-500/10 blur-3xl pointer-events-none" />
                <div className="absolute -bottom-12 left-10 w-48 h-48 rounded-full
                        bg-violet-500/8 blur-3xl pointer-events-none" />

                <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center
                        justify-between gap-6">
                    <div>
                        <div className="flex items-center gap-2 mb-3">
                            <Sparkles size={16} className="text-brand-400" />
                            <span className="text-xs font-semibold text-brand-400 uppercase tracking-widest">
                                Your Learning Hub
                            </span>
                        </div>
                        <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                            Welcome back, <span className="text-brand-400">{user?.username || 'Student'}!</span>
                        </h1>
                        <p className="text-gray-400 mt-2 max-w-xl">
                            Continue your learning journey. Pick up where you left off or explore new courses.
                        </p>
                    </div>

                    <div className="flex flex-col items-end gap-2">
                        <div className="text-right">
                            <p className="text-4xl font-black text-white">{courses.length}</p>
                            <p className="text-xs text-gray-400 uppercase tracking-wider">Available Courses</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* ── Demo banner ──────────────────────────────────────────── */}
            {isDemo && !loading && (
                <div className="flex items-start gap-3 p-4 mb-8 rounded-2xl
                        bg-amber-500/8 border border-amber-500/25 text-amber-300">
                    <AlertCircle size={18} className="flex-shrink-0 mt-0.5" />
                    <div>
                        <p className="text-sm font-semibold">Demo Mode — Supabase not connected</p>
                        <p className="text-xs text-amber-400/80 mt-0.5">
                            Create a <code className="bg-black/30 px-1 rounded">.env</code> file with your Supabase URL &amp; key,
                            then add real data to your <code className="bg-black/30 px-1 rounded">courses</code> table.
                        </p>
                    </div>
                </div>
            )}

            {/* ── Section header ───────────────────────────────────────── */}
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-brand-500/15 flex items-center justify-center">
                        <BookOpen size={16} className="text-brand-400" />
                    </div>
                    <h2 className="text-xl font-bold text-white">
                        {isDemo ? 'Featured Courses' : 'All Courses'}
                    </h2>
                </div>

                {!loading && (
                    <button
                        onClick={fetchCourses}
                        className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white
                       transition-colors px-3 py-1.5 rounded-lg hover:bg-white/10"
                    >
                        <RefreshCw size={13} />
                        Refresh
                    </button>
                )}
            </div>

            {/* ── Grid ─────────────────────────────────────────────────── */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {loading
                    ? Array.from({ length: 6 }).map((_, i) => <CardSkeleton key={i} />)
                    : courses.map(course => (
                        <CourseCard key={course.id} course={course} user={user} />
                    ))
                }
            </div>

            {/* ── Empty state ───────────────────────────────────────────── */}
            {!loading && courses.length === 0 && (
                <div className="flex flex-col items-center justify-center py-24 gap-4 text-gray-600">
                    <div className="w-20 h-20 rounded-3xl bg-white/4 flex items-center justify-center">
                        <BookOpen size={36} className="text-gray-600" />
                    </div>
                    <p className="text-lg font-semibold text-gray-400">No courses yet</p>
                    <p className="text-sm text-gray-600">Add courses to your Supabase database to see them here.</p>
                </div>
            )}
        </div>
    )
}
