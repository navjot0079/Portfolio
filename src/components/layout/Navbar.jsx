import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiMenuAlt4, HiX } from 'react-icons/hi'
import { FiSun, FiMoon } from 'react-icons/fi'
import { navLinks } from '../../data/config'
import { useTheme } from '../../hooks/useTheme'

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const [activeSection, setActiveSection] = useState('')
    const { isLight, toggleTheme } = useTheme()

    useEffect(() => {
        const sectionIds = navLinks.map((link) => link.href.substring(1))
        const visibleRatios = new Map()

        const resolveActiveSection = () => {
            const scrollY = window.scrollY
            setIsScrolled(scrollY > 50)

            const firstSection = document.getElementById(sectionIds[0])
            const topThreshold = firstSection
                ? Math.max(120, firstSection.offsetTop - window.innerHeight * 0.45)
                : 180

            // At top of page (Hero): reset to top-level state
            if (scrollY < topThreshold) {
                setActiveSection((prev) => (prev === '' ? prev : ''))
                return
            }

            // Pick the visible section with highest intersection ratio,
            // falling back to scroll position if between thresholds
            let bestId = ''
            let bestRatio = 0
            for (const id of sectionIds) {
                const ratio = visibleRatios.get(id) || 0
                if (ratio > bestRatio) {
                    bestRatio = ratio
                    bestId = id
                }
            }

            if (bestId) {
                setActiveSection((prev) => (prev === bestId ? prev : bestId))
                return
            }

            for (const id of [...sectionIds].reverse()) {
                const el = document.getElementById(id)
                if (el && el.getBoundingClientRect().top <= 180) {
                    setActiveSection((prev) => (prev === id ? prev : id))
                    break
                }
            }
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    visibleRatios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0)
                })
                resolveActiveSection()
            },
            {
                rootMargin: '-18% 0px -35% 0px',
                threshold: [0, 0.15, 0.35, 0.6],
            }
        )

        sectionIds.forEach((id) => {
            const el = document.getElementById(id)
            if (el) observer.observe(el)
        })

        window.addEventListener('scroll', resolveActiveSection, { passive: true })
        resolveActiveSection()

        return () => {
            observer.disconnect()
            window.removeEventListener('scroll', resolveActiveSection)
        }
    }, [])

    const scrollToSection = (e, href) => {
        e.preventDefault()
        setIsMobileMenuOpen(false)
        const element = document.querySelector(href)
        if (element) {
            const offsetTop = element.offsetTop - 80
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth',
            })
        }
    }

    const isAtTop = activeSection === ''

    const ThemeToggleButton = ({ className = '' }) => (
        <motion.button
            type="button"
            onClick={toggleTheme}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.92 }}
            aria-label={isLight ? 'Switch to night theme' : 'Switch to day theme'}
            title={isLight ? 'Switch to night theme' : 'Switch to day theme'}
            className={`relative w-9 h-9 rounded-full border border-border/80 bg-primary-50/70 hover:border-slate/60 hover:shadow-glow flex items-center justify-center text-text-secondary hover:text-text-primary transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate ${className}`}
        >
            <AnimatePresence mode="wait" initial={false}>
                {isLight ? (
                    <motion.span
                        key="moon"
                        initial={{ rotate: -60, opacity: 0, scale: 0.6 }}
                        animate={{ rotate: 0, opacity: 1, scale: 1 }}
                        exit={{ rotate: 60, opacity: 0, scale: 0.6 }}
                        transition={{ duration: 0.22 }}
                        className="inline-flex items-center justify-center"
                    >
                        <FiMoon className="w-4 h-4" />
                    </motion.span>
                ) : (
                    <motion.span
                        key="sun"
                        initial={{ rotate: 60, opacity: 0, scale: 0.6 }}
                        animate={{ rotate: 0, opacity: 1, scale: 1 }}
                        exit={{ rotate: -60, opacity: 0, scale: 0.6 }}
                        transition={{ duration: 0.22 }}
                        className="inline-flex items-center justify-center"
                    >
                        <FiSun className="w-4 h-4" />
                    </motion.span>
                )}
            </AnimatePresence>
        </motion.button>
    )

    return (
        <>
            <motion.header
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
                    ? 'glass-effect shadow-lg'
                    : 'bg-transparent'
                    }`}
            >
                <nav className="section-container" aria-label="Main navigation">
                    <div className="flex items-center justify-between h-16 sm:h-20">
                        {/* Logo */}
                        <motion.a
                            href="#"
                            className="text-xl sm:text-2xl font-bold text-text-primary rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={(e) => {
                                e.preventDefault()
                                window.scrollTo({ top: 0, behavior: 'smooth' })
                            }}
                        >
                            portfolio<span className="text-slate">.</span>
                        </motion.a>

                        {/* Desktop Navigation */}
                        <div className="hidden lg:flex items-center gap-3">
                            <div className="flex items-center gap-2">
                                {navLinks.map((link, index) => {
                                    const sectionId = link.href.substring(1)
                                    const isActiveSection = activeSection === sectionId
                                    const showRotatingBorder = isAtTop || isActiveSection

                                    return (
                                        <motion.a
                                            key={link.name}
                                            href={link.href}
                                            onClick={(e) => scrollToSection(e, link.href)}
                                            aria-current={isActiveSection ? 'page' : undefined}
                                            className={`nav-link-pill text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate ${
                                                showRotatingBorder ? 'nav-link-pill-active' : ''
                                            } ${
                                                isActiveSection
                                                    ? 'text-text-primary'
                                                    : 'text-text-secondary hover:text-text-primary'
                                            }`}
                                            initial={{ opacity: 0, y: -10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: index * 0.08 }}
                                            whileHover={{ y: -1 }}
                                        >
                                            <span className="nav-link-pill-inner">
                                                {link.name}
                                            </span>
                                        </motion.a>
                                    )
                                })}
                            </div>

                            <div className="pl-2 ml-1 border-l border-border/60">
                                <ThemeToggleButton />
                            </div>
                        </div>

                        {/* Mobile Controls */}
                        <div className="flex lg:hidden items-center gap-2">
                            <ThemeToggleButton />
                            <motion.button
                                whileTap={{ scale: 0.9 }}
                                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                                className="p-2 text-text-primary rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate"
                                aria-label="Toggle menu"
                                aria-expanded={isMobileMenuOpen}
                            >
                                {isMobileMenuOpen ? (
                                    <HiX className="w-6 h-6" />
                                ) : (
                                    <HiMenuAlt4 className="w-6 h-6" />
                                )}
                            </motion.button>
                        </div>
                    </div>
                </nav>
            </motion.header>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="fixed inset-0 z-40 lg:hidden"
                    >
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-primary/80 backdrop-blur-sm"
                            onClick={() => setIsMobileMenuOpen(false)}
                        />

                        {/* Menu Panel */}
                        <motion.nav
                            aria-label="Mobile navigation"
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="absolute right-0 top-0 bottom-0 w-72 bg-primary-50 border-l border-border p-8 pt-24"
                        >
                            <div className="flex flex-col gap-4">
                                {navLinks.map((link, index) => {
                                    const sectionId = link.href.substring(1)
                                    const isActiveSection = activeSection === sectionId
                                    const showRotatingBorder = isAtTop || isActiveSection

                                    return (
                                        <motion.a
                                            key={link.name}
                                            href={link.href}
                                            onClick={(e) => scrollToSection(e, link.href)}
                                            aria-current={isActiveSection ? 'page' : undefined}
                                            className={`nav-link-pill self-start text-base font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate ${
                                                showRotatingBorder ? 'nav-link-pill-active' : ''
                                            } ${
                                                isActiveSection
                                                    ? 'text-text-primary'
                                                    : 'text-text-secondary hover:text-text-primary'
                                            }`}
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: index * 0.05 }}
                                        >
                                            <span className="nav-link-pill-inner">
                                                {link.name}
                                            </span>
                                        </motion.a>
                                    )
                                })}
                            </div>
                        </motion.nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}

export default Navbar
