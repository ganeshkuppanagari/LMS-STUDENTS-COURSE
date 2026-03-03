import { useState } from 'react'
import { AlertTriangle, Maximize2, ThumbsUp, Share2 } from 'lucide-react'

/**
 * VideoPlayer
 * @param {object} video – The currently selected video object { id, title, youtube_video_id }
 */
export default function VideoPlayer({ video }) {
    const [liked, setLiked] = useState(false)

    if (!video) {
        return (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-gray-500 p-8">
                <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center">
                    <AlertTriangle size={28} className="text-gray-600" />
                </div>
                <p className="text-sm">Select a lesson from the sidebar to start watching.</p>
            </div>
        )
    }

    if (!video.youtube_video_id) {
        return (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-gray-500 p-8">
                <AlertTriangle size={28} className="text-yellow-500" />
                <p className="text-sm text-yellow-400">No video ID found for this lesson.</p>
            </div>
        )
    }

    const embedUrl = `https://www.youtube.com/embed/${video.youtube_video_id}?rel=0&modestbranding=1&autoplay=1`

    return (
        <div className="flex flex-col h-full animate-fade-in">
            {/* iFrame wrapper — 16:9 aspect ratio */}
            <div className="relative w-full bg-black" style={{ paddingTop: '56.25%' }}>
                <iframe
                    key={video.youtube_video_id}   /* forces remount on video change */
                    src={embedUrl}
                    title={video.title}
                    className="absolute inset-0 w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    frameBorder="0"
                />
            </div>

            {/* Video meta bar */}
            <div className="p-5 border-b border-white/8 bg-dark-100/60 flex items-start justify-between gap-4 flex-shrink-0">
                <div className="flex-1 min-w-0">
                    <h2 className="text-lg font-bold text-white leading-snug truncate">
                        {video.title}
                    </h2>
                    <p className="text-sm text-gray-400 mt-1">
                        Watch the lesson, then proceed to the next one.
                    </p>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 flex-shrink-0">
                    <button
                        onClick={() => setLiked(l => !l)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium
              transition-all duration-200 border
              ${liked
                                ? 'bg-brand-500/15 border-brand-500/40 text-brand-300'
                                : 'bg-white/5 border-white/10 text-gray-400 hover:text-white hover:bg-white/10'
                            }`}
                        aria-label="Like this video"
                    >
                        <ThumbsUp size={13} className={liked ? 'fill-brand-400 text-brand-400' : ''} />
                        Like
                    </button>

                    <button
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium
              bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-white/10
              transition-all duration-200"
                        aria-label="Share this video"
                    >
                        <Share2 size={13} />
                        Share
                    </button>
                </div>
            </div>
        </div>
    )
}
