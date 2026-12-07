import { useState, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'portfolio-theme'

const getInitialTheme = () => {
    if (typeof document !== 'undefined') {
        const preset = document.documentElement.dataset.theme
        if (preset === 'light' || preset === 'dark') {
            return preset
        }
    }

    try {
        const saved = window.localStorage.getItem(STORAGE_KEY)
        if (saved === 'light' || saved === 'dark') {
            return saved
        }
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
            return 'light'
        }
    } catch {
        // Ignore storage access errors
    }

    return 'dark'
}

export const useTheme = () => {
    const [theme, setTheme] = useState(getInitialTheme)

    useEffect(() => {
        const root = document.documentElement
        root.dataset.theme = theme
        root.style.colorScheme = theme

        try {
            window.localStorage.setItem(STORAGE_KEY, theme)
        } catch {
            // Ignore storage access errors
        }

        const metaThemeColor = document.querySelector('meta[name="theme-color"]')
        if (metaThemeColor) {
            metaThemeColor.setAttribute('content', theme === 'light' ? '#f5f6f8' : '#0b0b0b')
        }
    }, [theme])

    const toggleTheme = useCallback(() => {
        setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
    }, [])

    return {
        theme,
        isLight: theme === 'light',
        setTheme,
        toggleTheme,
    }
}

export default useTheme
