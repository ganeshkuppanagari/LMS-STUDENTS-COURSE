import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import VideoPlayer from '../components/VideoPlayer'
import VideoSidebar from '../components/VideoSidebar'
import { SidebarSkeleton } from '../components/Skeletons'
import {
    ArrowLeft, BookOpen, Star, Users, Clock,
    AlertCircle, ChevronRight, ChevronLeft, Menu, X
} from 'lucide-react'

// ── Demo fallback ────────────────────────────────────────────────────────────
const DEMO_COURSE = {
    id: 'demo-1',
    title: 'Complete Web Development Bootcamp 2024',
    description:
        'Learn HTML, CSS, JavaScript, React, Node, and more. You will understand how to use each technology and what it is used for. By the end of this course, build fully-fledged websites and web apps using the latest technologies.',
    thumbnail_url: 'https://images.unsplash.com/photo-1593720219276-0b1eacd0aef4?w=640&q=80',
    instructor_name: 'Angela Yu',
}

const DEMO_VIDEOS = [
    { id: 'v1', course_id: 'demo-1', title: 'Welcome & Course Roadmap', youtube_video_id: 'PkZNo7MFNFg', order_number: 1 },
    { id: 'v2', course_id: 'demo-1', title: 'How Websites Work', youtube_video_id: 'zXqs6X0lzKI', order_number: 2 },
    { id: 'v3', course_id: 'demo-1', title: 'HTML Structure & Semantics', youtube_video_id: 'UB1O30fR-EE', order_number: 3 },
    { id: 'v4', course_id: 'demo-1', title: 'CSS Deep Dive', youtube_video_id: 'yfoY53QXEnI', order_number: 4 },
    { id: 'v5', course_id: 'demo-1', title: 'Flexbox & CSS Grid Mastery', youtube_video_id: 'JJSoEo8JSnc', order_number: 5 },
    { id: 'v6', course_id: 'demo-1', title: 'JavaScript Fundamentals', youtube_video_id: 'W6NZfCO5SIk', order_number: 6 },
    { id: 'v7', course_id: 'demo-1', title: 'DOM Manipulation', youtube_video_id: 'y17RuWkWdn8', order_number: 7 },
    { id: 'v8', course_id: 'demo-1', title: 'React Intro & JSX', youtube_video_id: 'Tn6-PIqc4UM', order_number: 8 },
    { id: 'v9', course_id: 'demo-1', title: 'Bonus: Full Project Walkthrough', youtube_video_id: 'fHKPQEVCX-s', order_number: 9 },
]

// ── Component ─────────────────────────────────────────────────────────────────
export default function CourseDetails() {
    const { id } = useParams()

    const [course, setCourse] = useState(null)
    const [videos, setVideos] = useState([])
    const [selectedVideo, setSelected] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [isDemo, setIsDemo] = useState(false)
    const [sidebarOpen, setSidebar] = useState(true)

    useEffect(() => {
        const load = async () => {
            setLoading(true)
            setError(null)
            setIsDemo(false)

            try {
                // Fetch course
                const { data: courseData, error: courseErr } = await supabase
                    .from('courses')
                    .select('*')
                    .eq('id', id)
                    .single()

                if (courseErr) throw courseErr

                // Fetch videos
                const { data: videoData, error: videoErr } = await supabase
                    .from('videos')
                    .select('*')
                    .eq('course_id', id)
                    .order('order_number', { ascending: true })

                if (videoErr) throw videoErr

                setCourse(courseData)
                setVideos(videoData || [])
                setSelected(videoData?.[0] || null)
            } catch (err) {
                console.error('Supabase error:', err.message)
                // Show demo data if Supabase is unavailable or ID is a demo ID
                setCourse(DEMO_COURSE)
                setVideos(DEMO_VIDEOS)
                setSelected(DEMO_VIDEOS[0])
                setIsDemo(true)
            } finally {
                setLoading(false)
            }
        }

        load()
    }, [id])

    // Navigate to next/previous video
    const currentIndex = videos.findIndex(v => v.id === selectedVideo?.id)
    const hasPrev = currentIndex > 0
    const hasNext = currentIndex < videos.length - 1

    const goNext = () => hasNext && setSelected(videos[currentIndex + 1])
    const goPrev = () => hasPrev && setSelected(videos[currentIndex - 1])

    // ── Loading state ──
    if (loading) {
        return (
            <div className="h-[calc(100vh-4rem)] flex overflow-hidden">
                {/* Sidebar skeleton */}
                <div className="w-80 flex-shrink-0 flex flex-col bg-dark-200 border-r border-white/10">
                    <div className="px-4 py-4 border-b border-white/10">
                        <div className="h-3 bg-white/10 rounded w-1/2 mb-2 animate-pulse" />
                        <div className="h-4 bg-white/10 rounded w-1/3 animate-pulse" />
                    </div>
                    <SidebarSkeleton count={8} />
                </div>
                {/* Main skeleton */}
                <div className="flex-1 flex flex-col">
                    <div className="w-full aspect-video bg-white/5 animate-pulse" style={{ maxHeight: '55vh' }} />
                    <div className="p-5 space-y-3">
                        <div className="h-6 bg-white/10 rounded w-2/3 animate-pulse" />
                        <div className="h-4 bg-white/5 rounded w-1/2 animate-pulse" />
                    </div>
                </div>
            </div>
        )
    }

    // ── Error state ──
    if (error) {
        return (
            <div className="flex flex-col items-center justify-center h-96 gap-4 text-gray-500">
                <AlertCircle size={32} className="text-red-400" />
                <p className="text-sm text-red-400">{error}</p>
                <Link to="/" className="btn-secondary text-sm">← Back to courses</Link>
            </div>
        )
    }

    if (!course) return null

    return (
        <div className="h-[calc(100vh-4rem)] flex flex-col overflow-hidden">

            {/* ── Top bar ────────────────────────────────────────────────── */}
            <div className="flex items-center justify-between px-4 py-3
                      border-b border-white/10 bg-dark-200/70 backdrop-blur-sm
                      flex-shrink-0 gap-4">
                <div className="flex items-center gap-3 min-w-0">
                    <Link
                        to="/"
                        className="p-1.5 rounded-lg hover:bg-white/10 transition-colors text-gray-400 hover:text-white flex-shrink-0"
                        aria-label="Back to courses"
                    >
                        <ArrowLeft size={18} />
                    </Link>
                    <div className="min-w-0">
                        <p className="text-xs text-gray-500 truncate">
                            {course.instructor_name}
                        </p>
                        <h1 className="text-sm font-bold text-white truncate leading-snug">
                            {course.title}
                        </h1>
                    </div>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                    {/* Prev / Next */}
                    <button
                        onClick={goPrev}
                        disabled={!hasPrev}
                        className="p-2 rounded-lg hover:bg-white/10 transition-colors text-gray-400
                       hover:text-white disabled:opacity-30 disabled:cursor-not-allowed"
                        aria-label="Previous lesson"
                    >
                        <ChevronLeft size={16} />
                    </button>
                    <span className="text-xs text-gray-500 whitespace-nowrap hidden sm:block">
                        {currentIndex + 1} / {videos.length}
                    </span>
                    <button
                        onClick={goNext}
                        disabled={!hasNext}
                        className="p-2 rounded-lg hover:bg-white/10 transition-colors text-gray-400
                       hover:text-white disabled:opacity-30 disabled:cursor-not-allowed"
                        aria-label="Next lesson"
                    >
                        <ChevronRight size={16} />
                    </button>

                    {/* Toggle sidebar */}
                    <button
                        onClick={() => setSidebar(s => !s)}
                        className="p-2 rounded-lg hover:bg-white/10 transition-colors text-gray-400
                       hover:text-white ml-1"
                        aria-label="Toggle sidebar"
                    >
                        {sidebarOpen ? <X size={16} /> : <Menu size={16} />}
                    </button>
                </div>
            </div>

            {/* ── Main layout ────────────────────────────────────────────── */}
            <div className="flex flex-1 overflow-hidden">

                {/* Sidebar */}
                <div className={`
          flex-shrink-0 overflow-hidden transition-all duration-300 ease-in-out
          ${sidebarOpen ? 'w-72 lg:w-80' : 'w-0'}
        `}>
                    {sidebarOpen && (
                        <VideoSidebar
                            videos={videos}
                            activeId={selectedVideo?.id}
                            onSelect={setSelected}
                        />
                    )}
                </div>

                {/* Player + info */}
                <div className="flex-1 flex flex-col overflow-y-auto bg-dark-300 min-w-0">
                    <VideoPlayer video={selectedVideo} />

                    {/* Course info panel */}
                    <div className="p-6 lg:p-8 space-y-6">

                        {/* Demo badge */}
                        {isDemo && (
                            <div className="flex items-start gap-3 p-4 rounded-2xl
                              bg-amber-500/10 border border-amber-500/25 text-amber-300">
                                <AlertCircle size={16} className="flex-shrink-0 mt-0.5" />
                                <p className="text-xs">
                                    <span className="font-semibold">Demo Mode</span> – Connect Supabase to load real course content.
                                </p>
                            </div>
                        )}

                        {/* About course */}
                        <div className="glass-card p-6">
                            <h3 className="text-base font-bold text-white mb-3 flex items-center gap-2">
                                <BookOpen size={16} className="text-brand-400" />
                                About This Course
                            </h3>
                            <p className="text-sm text-gray-400 leading-relaxed">
                                {course.description || 'No description available.'}
                            </p>

                            <div className="mt-5 grid grid-cols-3 gap-4">
                                {[
                                    { icon: Star, label: 'Rating', value: '4.8 ★', color: 'text-amber-400' },
                                    { icon: Users, label: 'Students', value: '3,482', color: 'text-emerald-400' },
                                    { icon: Clock, label: 'Duration', value: `${videos.length} lessons`, color: 'text-brand-400' },
                                ].map(({ icon: Icon, label, value, color }) => (
                                    <div key={label} className="flex flex-col items-center text-center p-3
                                              rounded-xl bg-white/5 border border-white/10">
                                        <Icon size={16} className={`${color} mb-1.5`} />
                                        <p className="text-sm font-bold text-white">{value}</p>
                                        <p className="text-xs text-gray-500 mt-0.5">{label}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Instructor card */}
                        <div className="glass-card p-6 flex items-center gap-4">
                            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-400 to-brand-700
                              flex items-center justify-center text-2xl font-black text-white flex-shrink-0">
                                {(course.instructor_name || 'I')[0].toUpperCase()}
                            </div>
                            <div>
                                <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Instructor</p>
                                <p className="text-base font-bold text-white">{course.instructor_name || 'Unknown'}</p>
                                <div className="flex items-center gap-1 mt-1 text-amber-400">
                                    {Array.from({ length: 5 }).map((_, i) => (
                                        <Star key={i} size={11} className="fill-amber-400" />
                                    ))}
                                    <span className="text-xs text-gray-500 ml-1">Top Rated Instructor</span>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    )
}
