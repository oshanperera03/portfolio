/** @type {import('tailwindcss').Config} */
export default {
    darkMode: 'class',
    content: ["./index.html", "./src/**/*.{js,jsx}"],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Plus Jakarta Sans', 'system-ui', '-apple-system', 'sans-serif'],
                mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
            },
            colors: {
                ink: {
                    DEFAULT: '#0F172A',
                    muted: '#475569',
                    subtle: '#64748B',
                },
                accent: {
                    DEFAULT: '#1D4ED8',
                    hover: '#1E40AF',
                    soft: '#EFF6FF',
                },
            },
        },
    },
    plugins: [],
}
