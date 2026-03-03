import { PlayCircle, CheckCircle2 } from 'lucide-react'

/**
 * VideoSidebar
 * @param {object[]} videos   – Array of video objects from Supabase
 * @param {string}   activeId – ID of currently playing video
 * @param {function} onSelect – Callback when a video is clicked
 */
export default function VideoSidebar({ videos = [], activeId, onSelect }) {
    return (
        <aside className="flex flex-col h-full bg-dark-200 border-r border-white/10">
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-4 border-b border-white/10 flex-shrink-0">
                <div>
                    <p className="text-xs text-gray-400 uppercase tracking-widest font-medium mb-0.5">
                        Course Content
                    </p>
                    <p className="text-sm font-semibold text-white">
                        {videos.length} {videos.length === 1 ? 'lesson' : 'lessons'}
                    </p>
                </div>

                {/* Progress ring (decorative) */}
                <div className="flex-shrink-0 w-10 h-10 relative">
                    <svg viewBox="0 0 36 36" className="w-10 h-10 -rotate-90">
                        <circle cx="18" cy="18" r="14" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="3" />
                        <circle
                            cx="18" cy="18" r="14"
                            fill="none"
                            stroke="#4f5bff"
                            strokeWidth="3"
                            strokeDasharray="88"
                            strokeDashoffset="66"
                            strokeLinecap="round"
                        />
                    </svg>
                    <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-brand-400">
                        25%
                    </span>
                </div>
            </div>

            {/* Video list */}
            <ul className="flex-1 overflow-y-auto py-2 space-y-0.5">
                {videos.map((video, index) => {
                    const isActive = video.id === activeId
                    const isCompleted = false // future: track completion

                    // Icon box style
                    let iconBoxClass = 'flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center mt-0.5 transition-colors duration-200 '
                    if (isActive) {
                        iconBoxClass += 'bg-brand-500 text-white'
                    } else if (isCompleted) {
                        iconBoxClass += 'bg-emerald-500/20 text-emerald-400'
                    } else {
                        iconBoxClass += 'bg-white/10 text-gray-400'
                    }

                    return (
                        <li key={video.id}>
                            <button
                                onClick={() => onSelect(video)}
                                className={`sidebar-item w-full text-left${isActive ? ' active' : ''}`}
                                aria-current={isActive ? 'true' : undefined}
                            >
                                {/* Number / status icon */}
                                <div className={iconBoxClass}>
                                    {isActive ? (
                                        <PlayCircle size={14} className="fill-white text-white" />
                                    ) : isCompleted ? (
                                        <CheckCircle2 size={14} />
                                    ) : (
                                        <span className="text-[11px] font-bold">{index + 1}</span>
                                    )}
                                </div>

                                {/* Title + lesson number */}
                                <div className="flex-1 min-w-0">
                                    <p className={`text-[13px] leading-snug font-medium truncate transition-colors ${isActive ? 'text-brand-300' : 'text-gray-300'}`}>
                                        {video.title}
                                    </p>
                                    <p className="text-[11px] text-gray-500 mt-0.5">Lesson {index + 1}</p>
                                </div>
                            </button>
                        </li>
                    )
                })}
            </ul>
        </aside>
    )
}
