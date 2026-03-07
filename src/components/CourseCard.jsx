import { useState } from 'react'
import { Link } from 'react-router-dom'
import { BookOpen, Star, Clock, Users, CheckCircle2, Loader2 } from 'lucide-react'

// ── Helpers ─────────────────────────────────────────────────────────────────

const gradients = [
    'from-violet-600/30 to-indigo-600/10',
    'from-sky-600/30 to-cyan-600/10',
    'from-emerald-600/30 to-teal-600/10',
    'from-orange-600/30 to-amber-600/10',
    'from-rose-600/30 to-pink-600/10',
    'from-fuchsia-600/30 to-purple-600/10',
]

function seedGradient(id = '') {
    let hash = 0
    for (let i = 0; i < id.length; i++) hash = id.charCodeAt(i) + ((hash << 5) - hash)
    return gradients[Math.abs(hash) % gradients.length]
}

// ── Component ────────────────────────────────────────────────────────────────

export default function CourseCard({ course, user }) {
    const gradient = seedGradient(course.id)
    const storageKey = `enrolled_${user?.username || 'guest'}_${course.id}`
    const [enrolled, setEnrolled] = useState(() => !!localStorage.getItem(storageKey))
    const [enrolling, setEnrolling] = useState(false)

    const handleEnroll = async (e) => {
        e.preventDefault() // Don't navigate on click
        if (enrolled || enrolling) return
        setEnrolling(true)
        // Simulate API call
        await new Promise(r => setTimeout(r, 900))
        localStorage.setItem(storageKey, '1')
        setEnrolled(true)
        setEnrolling(false)
    }

    return (
        <Link
            to={`/course/${course.id}`}
            className="group flex flex-col rounded-2xl overflow-hidden border border-white/8
                 bg-dark-100 hover:border-brand-500/40 transition-all duration-300
                 hover:shadow-2xl hover:shadow-brand-500/10 hover:-translate-y-1 animate-fade-in"
        >
            {/* Thumbnail */}
            <div className="relative aspect-video overflow-hidden bg-dark-200">
                {course.thumbnail_url ? (
                    <img
                        src={course.thumbnail_url}
                        alt={course.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                        onError={(e) => { e.currentTarget.style.display = 'none' }}
                    />
                ) : (
                    <div className={`w-full h-full bg-gradient-to-br ${gradient} flex items-center justify-center`}>
                        <BookOpen size={40} className="text-white/30" />
                    </div>
                )}

                {/* Overlay badge */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark-300/80 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3">
                    <span className="tag text-xs">Course</span>
                </div>

                {/* Enrolled badge */}
                {enrolled && (
                    <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold text-emerald-300 border border-emerald-500/30"
                        style={{ background: 'rgba(16,185,129,0.15)', backdropFilter: 'blur(6px)' }}>
                        <CheckCircle2 size={11} className="fill-emerald-400 text-emerald-400" />
                        Enrolled
                    </div>
                )}
            </div>

            {/* Content */}
            <div className="flex flex-col flex-1 p-5 gap-3">
                {/* Title */}
                <h3 className="text-[15px] font-semibold text-white leading-snug line-clamp-2
                       group-hover:text-brand-300 transition-colors">
                    {course.title}
                </h3>

                {/* Instructor */}
                <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-brand-400 to-brand-600
                          flex items-center justify-center text-[10px] font-bold text-white flex-shrink-0">
                        {(course.instructor_name || 'I')[0].toUpperCase()}
                    </div>
                    <p className="text-xs text-gray-400 truncate">{course.instructor_name || 'Instructor'}</p>
                </div>

                {/* Description */}
                {course.description && (
                    <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
                        {course.description}
                    </p>
                )}

                {/* Footer meta */}
                <div className="mt-auto pt-3 border-t border-white/6 flex items-center justify-between">
                    <div className="flex items-center gap-1 text-amber-400">
                        <Star size={12} className="fill-amber-400" />
                        <span className="text-xs font-semibold">4.8</span>
                        <span className="text-xs text-gray-500 ml-0.5">(1.2k)</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-500">
                        <span className="flex items-center gap-1 text-xs">
                            <Clock size={11} /> 12h
                        </span>
                        <span className="flex items-center gap-1 text-xs">
                            <Users size={11} /> 3.4k
                        </span>
                    </div>
                </div>

                {/* Enroll button */}
                <button
                    id={`enroll-btn-${course.id}`}
                    onClick={handleEnroll}
                    disabled={enrolled || enrolling}
                    className={`enroll-btn${enrolled ? ' enroll-btn--done' : enrolling ? ' enroll-btn--loading' : ''}`}
                >
                    {enrolling ? (
                        <>
                            <Loader2 size={14} className="animate-spin" />
                            Enrolling…
                        </>
                    ) : enrolled ? (
                        <>
                            <CheckCircle2 size={14} />
                            Enrolled ✓
                        </>
                    ) : (
                        'Enroll Now'
                    )}
                </button>
            </div>
        </Link>
    )
}
