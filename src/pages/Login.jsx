import { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { GraduationCap, Eye, EyeOff, User, Mail, Lock, ShieldCheck, ArrowRight, Sparkles, RefreshCw } from 'lucide-react'

// ── Math Captcha Generator ───────────────────────────────────────────────────
function generateCaptcha() {
    const ops = ['+', '-', '×']
    const op = ops[Math.floor(Math.random() * ops.length)]
    let a, b, answer

    if (op === '+') {
        a = Math.floor(Math.random() * 20) + 1
        b = Math.floor(Math.random() * 20) + 1
        answer = a + b
    } else if (op === '-') {
        a = Math.floor(Math.random() * 20) + 10
        b = Math.floor(Math.random() * 10) + 1
        answer = a - b
    } else {
        a = Math.floor(Math.random() * 9) + 2
        b = Math.floor(Math.random() * 9) + 2
        answer = a * b
    }

    return { question: `${a} ${op} ${b} = ?`, answer }
}

// ── Floating orb component ───────────────────────────────────────────────────
function FloatOrb({ style }) {
    return <div className="login-orb" style={style} />
}

export default function Login({ onLogin }) {
    const navigate = useNavigate()
    const [form, setForm] = useState({ username: '', email: '', password: '', captcha: '' })
    const [showPassword, setShowPassword] = useState(false)
    const [captcha, setCaptcha] = useState(generateCaptcha)
    const [errors, setErrors] = useState({})
    const [loading, setLoading] = useState(false)
    const [shake, setShake] = useState(false)
    const [focused, setFocused] = useState('')

    const refreshCaptcha = useCallback(() => {
        setCaptcha(generateCaptcha())
        setForm(f => ({ ...f, captcha: '' }))
        setErrors(e => ({ ...e, captcha: '' }))
    }, [])

    const validate = () => {
        const errs = {}
        if (!form.username.trim()) errs.username = 'Username is required'
        else if (form.username.trim().length < 3) errs.username = 'At least 3 characters'

        if (!form.email.trim()) errs.email = 'Email is required'
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Enter a valid email'

        if (!form.password) errs.password = 'Password is required'
        else if (form.password.length < 6) errs.password = 'At least 6 characters'

        if (!form.captcha) errs.captcha = 'Please solve the captcha'
        else if (parseInt(form.captcha) !== captcha.answer) errs.captcha = `Incorrect — try again`

        return errs
    }

    const handleChange = (e) => {
        const { name, value } = e.target
        setForm(f => ({ ...f, [name]: value }))
        if (errors[name]) setErrors(e => ({ ...e, [name]: '' }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        const errs = validate()
        if (Object.keys(errs).length > 0) {
            setErrors(errs)
            if (errs.captcha) refreshCaptcha()
            setShake(true)
            setTimeout(() => setShake(false), 600)
            return
        }

        setLoading(true)
        // Simulate auth delay
        await new Promise(r => setTimeout(r, 1200))
        setLoading(false)

        // Pass user info up and navigate
        onLogin({ username: form.username, email: form.email })
        navigate('/')
    }

    return (
        <div className="login-root">
            {/* Animated background orbs */}
            <FloatOrb style={{ width: 400, height: 400, top: '-100px', left: '-100px', background: 'radial-gradient(circle, rgba(79,91,255,0.18) 0%, transparent 70%)', animationDelay: '0s' }} />
            <FloatOrb style={{ width: 300, height: 300, bottom: '50px', right: '-50px', background: 'radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)', animationDelay: '-3s' }} />
            <FloatOrb style={{ width: 200, height: 200, top: '40%', right: '20%', background: 'radial-gradient(circle, rgba(6,182,212,0.12) 0%, transparent 70%)', animationDelay: '-6s' }} />

            {/* Card */}
            <div className={`login-card${shake ? ' login-shake' : ''}`}>
                {/* Header glow line */}
                <div className="login-card-glow" />

                {/* Logo / Brand */}
                <div className="login-brand">
                    <div className="login-logo">
                        <GraduationCap size={26} color="#fff" />
                    </div>
                    <div>
                        <h1 className="login-title">Learn<span style={{ color: '#6680ff' }}>Flow</span></h1>
                        <p className="login-subtitle">Welcome back — sign in to continue</p>
                    </div>
                </div>

                {/* Divider */}
                <div className="login-divider">
                    <span className="login-divider-line" />
                    <span className="login-divider-text"><Sparkles size={12} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 4, color: '#6680ff' }} />Student Portal</span>
                    <span className="login-divider-line" />
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="login-form" noValidate>

                    {/* Username */}
                    <div className="lf-group">
                        <label className="lf-label" htmlFor="login-username">Username</label>
                        <div className={`lf-input-wrap${focused === 'username' ? ' lf-focus' : ''}${errors.username ? ' lf-error-border' : ''}`}>
                            <User size={16} className="lf-icon" />
                            <input
                                id="login-username"
                                name="username"
                                type="text"
                                autoComplete="username"
                                placeholder="Enter your username"
                                value={form.username}
                                onChange={handleChange}
                                onFocus={() => setFocused('username')}
                                onBlur={() => setFocused('')}
                                className="lf-input"
                            />
                        </div>
                        {errors.username && <p className="lf-err">{errors.username}</p>}
                    </div>

                    {/* Email */}
                    <div className="lf-group">
                        <label className="lf-label" htmlFor="login-email">Email Address</label>
                        <div className={`lf-input-wrap${focused === 'email' ? ' lf-focus' : ''}${errors.email ? ' lf-error-border' : ''}`}>
                            <Mail size={16} className="lf-icon" />
                            <input
                                id="login-email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                placeholder="you@example.com"
                                value={form.email}
                                onChange={handleChange}
                                onFocus={() => setFocused('email')}
                                onBlur={() => setFocused('')}
                                className="lf-input"
                            />
                        </div>
                        {errors.email && <p className="lf-err">{errors.email}</p>}
                    </div>

                    {/* Password */}
                    <div className="lf-group">
                        <label className="lf-label" htmlFor="login-password">Password</label>
                        <div className={`lf-input-wrap${focused === 'password' ? ' lf-focus' : ''}${errors.password ? ' lf-error-border' : ''}`}>
                            <Lock size={16} className="lf-icon" />
                            <input
                                id="login-password"
                                name="password"
                                type={showPassword ? 'text' : 'password'}
                                autoComplete="current-password"
                                placeholder="Enter your password"
                                value={form.password}
                                onChange={handleChange}
                                onFocus={() => setFocused('password')}
                                onBlur={() => setFocused('')}
                                className="lf-input"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(v => !v)}
                                className="lf-eye-btn"
                                aria-label={showPassword ? 'Hide password' : 'Show password'}
                            >
                                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                            </button>
                        </div>
                        {errors.password && <p className="lf-err">{errors.password}</p>}
                    </div>

                    {/* Captcha */}
                    <div className="lf-group">
                        <label className="lf-label" htmlFor="login-captcha">Security Check</label>
                        <div className="lf-captcha-row">
                            <div className="lf-captcha-box">
                                <ShieldCheck size={14} style={{ color: '#6680ff', flexShrink: 0 }} />
                                <span className="lf-captcha-q">{captcha.question}</span>
                            </div>
                            <button type="button" onClick={refreshCaptcha} className="lf-captcha-refresh" aria-label="Refresh captcha">
                                <RefreshCw size={14} />
                            </button>
                        </div>
                        <div className={`lf-input-wrap${focused === 'captcha' ? ' lf-focus' : ''}${errors.captcha ? ' lf-error-border' : ''}`}>
                            <ShieldCheck size={16} className="lf-icon" />
                            <input
                                id="login-captcha"
                                name="captcha"
                                type="number"
                                placeholder="Type the answer"
                                value={form.captcha}
                                onChange={handleChange}
                                onFocus={() => setFocused('captcha')}
                                onBlur={() => setFocused('')}
                                className="lf-input"
                            />
                        </div>
                        {errors.captcha && <p className="lf-err">{errors.captcha}</p>}
                    </div>

                    {/* Submit */}
                    <button
                        id="login-submit-btn"
                        type="submit"
                        disabled={loading}
                        className="lf-submit-btn"
                    >
                        {loading ? (
                            <>
                                <span className="lf-spinner" />
                                Signing in…
                            </>
                        ) : (
                            <>
                                Sign In
                                <ArrowRight size={17} />
                            </>
                        )}
                    </button>
                </form>

                <p className="login-footer-note">
                    Don't have an account? Contact your <span style={{ color: '#6680ff' }}>administrator</span>.
                </p>
            </div>
        </div>
    )
}
