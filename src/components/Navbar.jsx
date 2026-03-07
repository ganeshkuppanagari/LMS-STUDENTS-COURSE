import { Link, useLocation } from 'react-router-dom'
import { GraduationCap, Search, Bell, ChevronRight, LogOut } from 'lucide-react'
import { useState } from 'react'

export default function Navbar({ user, onLogout }) {
    const [searchFocused, setSearchFocused] = useState(false)
    const location = useLocation()
    const isHome = location.pathname === '/'

    const initials = user?.username
        ? user.username.slice(0, 2).toUpperCase()
        : 'S'

    return (
        <header className="sticky top-0 z-50 border-b border-white/10 bg-dark-200/80 backdrop-blur-xl">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 gap-4">
                    {/* Logo */}
                    <Link
                        to="/"
                        className="flex items-center gap-2.5 flex-shrink-0 group"
                    >
                        <div className="w-9 h-9 rounded-xl bg-brand-500 flex items-center justify-center shadow-lg shadow-brand-500/30 group-hover:shadow-brand-500/50 transition-shadow">
                            <GraduationCap size={20} className="text-white" />
                        </div>
                        <span className="text-lg font-bold text-white tracking-tight">
                            Learn<span className="text-brand-400">Flow</span>
                        </span>
                    </Link>

                    {/* Search bar */}
                    <div className={`
            hidden md:flex items-center flex-1 max-w-md mx-4
            bg-white/5 border rounded-xl px-4 py-2.5 gap-3 transition-all duration-200
            ${searchFocused ? 'border-brand-500/60 bg-white/10 shadow-lg shadow-brand-500/10' : 'border-white/10 hover:border-white/20'}
          `}>
                        <Search size={16} className="text-gray-400 flex-shrink-0" />
                        <input
                            type="text"
                            placeholder="Search courses..."
                            className="flex-1 bg-transparent text-sm text-white placeholder-gray-500 outline-none"
                            onFocus={() => setSearchFocused(true)}
                            onBlur={() => setSearchFocused(false)}
                        />
                    </div>

                    {/* Right actions */}
                    <div className="flex items-center gap-2 flex-shrink-0">
                        <button
                            className="relative p-2.5 rounded-xl hover:bg-white/10 transition-colors"
                            aria-label="Notifications"
                        >
                            <Bell size={18} className="text-gray-300" />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-brand-500 rounded-full" />
                        </button>

                        {/* User info */}
                        {user && (
                            <div className="flex items-center gap-2">
                                <div className="hidden sm:block text-right">
                                    <p className="text-xs font-semibold text-white leading-none">{user.username}</p>
                                    <p className="text-[10px] text-gray-500 mt-0.5 truncate max-w-[120px]">{user.email}</p>
                                </div>
                                {/* Avatar */}
                                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white text-sm font-bold shadow-md">
                                    {initials}
                                </div>
                                {/* Logout */}
                                <button
                                    id="navbar-logout-btn"
                                    onClick={onLogout}
                                    title="Sign out"
                                    className="p-2 rounded-xl hover:bg-red-500/10 text-gray-400 hover:text-red-400 transition-colors"
                                    aria-label="Sign out"
                                >
                                    <LogOut size={17} />
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {/* Breadcrumb on course pages */}
                {!isHome && (
                    <div className="flex items-center gap-1.5 pb-3 text-xs text-gray-500">
                        <Link to="/" className="hover:text-brand-400 transition-colors">My Courses</Link>
                        <ChevronRight size={12} />
                        <span className="text-gray-300">Course Details</span>
                    </div>
                )}
            </div>
        </header>
    )
}
