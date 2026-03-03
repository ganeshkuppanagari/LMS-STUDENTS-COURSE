/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                brand: {
                    50: '#f0f4ff',
                    100: '#dce6ff',
                    200: '#baccff',
                    300: '#91acff',
                    400: '#6680ff',
                    500: '#4f5bff',
                    600: '#3a3af5',
                    700: '#2f2cd8',
                    800: '#2826ae',
                    900: '#272789',
                },
                dark: {
                    100: '#1e1e2e',
                    200: '#181825',
                    300: '#11111b',
                    400: '#0d0d15',
                }
            },
            opacity: {
                '8': '0.08',
                '15': '0.15',
            },
            fontFamily: {
                sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
            },
            backgroundImage: {
                'hero-gradient': 'linear-gradient(135deg, #1e1e2e 0%, #11111b 100%)',
                'card-gradient': 'linear-gradient(145deg, rgba(79,91,255,0.08) 0%, rgba(79,91,255,0) 100%)',
            },
            animation: {
                'fade-in': 'fadeIn 0.4s ease-out',
                'slide-up': 'slideUp 0.4s ease-out',
                'pulse-slow': 'pulse 3s ease-in-out infinite',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { transform: 'translateY(20px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
            },
        },
    },
    plugins: [],
}
