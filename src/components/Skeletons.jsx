/** Reusable skeleton loading placeholders */
export function CardSkeleton() {
    return (
        <div className="rounded-2xl overflow-hidden border border-white/6 bg-dark-100 animate-pulse">
            <div className="aspect-video bg-white/5" />
            <div className="p-5 space-y-3">
                <div className="h-4 bg-white/10 rounded-lg w-3/4" />
                <div className="h-3 bg-white/6 rounded-lg w-1/2" />
                <div className="h-3 bg-white/6 rounded-lg w-full" />
                <div className="h-3 bg-white/6 rounded-lg w-5/6" />
            </div>
        </div>
    )
}

export function SidebarSkeleton({ count = 6 }) {
    return (
        <div className="px-4 py-2 space-y-1">
            {Array.from({ length: count }).map((_, i) => (
                <div key={i} className="flex items-start gap-3 p-3 animate-pulse">
                    <div className="w-7 h-7 rounded-lg bg-white/10 flex-shrink-0" />
                    <div className="flex-1 space-y-2 pt-0.5">
                        <div className="h-3 bg-white/10 rounded w-4/5" />
                        <div className="h-2.5 bg-white/5 rounded w-1/2" />
                    </div>
                </div>
            ))}
        </div>
    )
}
