import { useRef, useState } from 'react'
import { motion, AnimatePresence, useScroll, useSpring, useTransform, useInView as useFramerInView } from 'framer-motion'
import { HiChevronDown, HiBriefcase, HiAcademicCap } from 'react-icons/hi'
import { experiences } from '../../data/config'
import { TiltCard } from '../ui'
import { usePrefersReducedMotion } from '../../hooks/useUtils'

const TimelineItem = ({ experience, index, prefersReducedMotion }) => {
    const [isExpanded, setIsExpanded] = useState(false)
    const itemRef = useRef(null)

    const isInView = useFramerInView(itemRef, {
        once: true,
        amount: 0.22,
    })

    const isRevealed = prefersReducedMotion || isInView

    return (
        <div ref={itemRef} className="relative pl-10 sm:pl-14 pb-10 last:pb-2 group">
            {/* Circular Timeline Node aligned on left rail */}
            <motion.div
                initial={prefersReducedMotion ? false : { scale: 0.75, opacity: 0.5 }}
                animate={
                    isRevealed
                        ? {
                              scale: 1,
                              opacity: 1,
                          }
                        : {
                              scale: 0.75,
                              opacity: 0.5,
                          }
                }
                transition={{
                    duration: 0.45,
                    delay: prefersReducedMotion ? 0 : 0.1,
                    ease: [0.22, 1, 0.36, 1],
                }}
                className={`absolute left-[2px] sm:left-[6px] top-6 z-20 w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all duration-500 ${
                    isRevealed
                        ? 'border-slate-light bg-primary shadow-[0_0_16px_rgb(var(--color-slate-light)/0.65)]'
                        : 'border-border-light bg-primary'
                }`}
            >
                <span
                    className={`w-1.5 h-1.5 rounded-full transition-all duration-500 ${
                        isRevealed
                            ? 'bg-text-primary scale-100 shadow-[0_0_8px_rgb(var(--color-text-primary)/0.8)]'
                            : 'bg-text-muted/40 scale-50'
                    }`}
                />
            </motion.div>

            {/* Experience Card with sequential fade + upward + horizontal reveal */}
            <motion.div
                initial={
                    prefersReducedMotion
                        ? false
                        : { opacity: 0, x: 26, y: 24 }
                }
                animate={
                    isRevealed
                        ? { opacity: 1, x: 0, y: 0 }
                        : { opacity: 0, x: 26, y: 24 }
                }
                transition={{
                    duration: 0.65,
                    delay: prefersReducedMotion ? 0 : Math.min(index * 0.08, 0.24),
                    ease: [0.22, 1, 0.36, 1],
                }}
            >
                <TiltCard
                    className="card overflow-hidden cursor-pointer border-border/80 group-hover:border-slate/45"
                    maxTilt={6}
                    hoverLift={-6}
                    hoverScale={1.015}
                    onClick={() => setIsExpanded((prev) => !prev)}
                >
                    {/* Animated subtle corner sheen */}
                    <div className="pointer-events-none absolute -top-16 -right-16 w-36 h-36 rounded-full bg-slate/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    {/* Header Row (floats in 3D) */}
                    <div
                        style={{ transform: 'translateZ(24px)' }}
                        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3"
                    >
                        <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-xl bg-accent-darker/80 border border-border flex items-center justify-center text-slate group-hover:text-text-primary group-hover:border-slate/40 group-hover:scale-110 transition-all duration-300">
                                <HiBriefcase className="w-4 h-4" />
                            </div>
                            <div>
                                <h3 className="text-lg sm:text-xl font-semibold text-text-primary group-hover:text-slate transition-colors duration-300">
                                    {experience.title}
                                </h3>
                                <p className="text-sm font-medium text-slate">{experience.company}</p>
                            </div>
                        </div>

                        <span className="self-start sm:self-center px-3 py-1 rounded-full text-xs font-mono text-text-muted bg-primary-100/70 border border-border/70 group-hover:border-slate/40 group-hover:text-text-primary transition-colors duration-300">
                            {experience.period}
                        </span>
                    </div>

                    {/* Description */}
                    <p
                        style={{ transform: 'translateZ(16px)' }}
                        className="text-sm text-text-secondary leading-relaxed"
                    >
                        {experience.description}
                    </p>

                    {/* Tech Preview Pills */}
                    <div
                        style={{ transform: 'translateZ(20px)' }}
                        className="flex flex-wrap items-center gap-2 mt-4"
                    >
                        {experience.technologies.map((tech) => (
                            <motion.span
                                key={tech}
                                whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.06 }}
                                className="px-2.5 py-1 text-xs font-medium text-text-muted bg-accent-darker/80 border border-border rounded-full group-hover:border-slate/30 group-hover:text-text-secondary transition-colors duration-300"
                            >
                                {tech}
                            </motion.span>
                        ))}
                    </div>

                    {/* Expand Toggle */}
                    <div
                        style={{ transform: 'translateZ(22px)' }}
                        className="mt-4 pt-3 border-t border-border/40 flex items-center justify-between"
                    >
                        <button
                            type="button"
                            onClick={(e) => {
                                e.stopPropagation()
                                setIsExpanded((prev) => !prev)
                            }}
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-text-muted hover:text-text-primary transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate rounded"
                        >
                            {isExpanded ? 'Hide Details' : 'View Highlights'}
                            <motion.span
                                animate={{ rotate: isExpanded ? 180 : 0 }}
                                transition={{ duration: 0.25 }}
                                className="inline-flex"
                            >
                                <HiChevronDown className="w-4 h-4" />
                            </motion.span>
                        </button>
                    </div>

                    {/* Expandable Details */}
                    <AnimatePresence>
                        {isExpanded && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.3 }}
                                className="overflow-hidden"
                                style={{ transform: 'translateZ(16px)' }}
                            >
                                <ul className="mt-4 space-y-2">
                                    {experience.details.map((detail, i) => (
                                        <motion.li
                                            key={i}
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: i * 0.08 }}
                                            className="flex items-start gap-2.5 text-sm text-text-secondary"
                                        >
                                            <span className="w-1.5 h-1.5 mt-2 bg-slate rounded-full flex-shrink-0" />
                                            {detail}
                                        </motion.li>
                                    ))}
                                </ul>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </TiltCard>
            </motion.div>
        </div>
    )
}

const Experience = () => {
    const prefersReducedMotion = usePrefersReducedMotion()
    const sectionRef = useRef(null)
    const timelineRef = useRef(null)

    const headerInView = useFramerInView(sectionRef, {
        once: true,
        amount: 0.1,
    })

    // Scroll-linked timeline progress across the Experience timeline
    const { scrollYProgress } = useScroll({
        target: timelineRef,
        offset: ['start 78%', 'end 68%'],
    })

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 110,
        damping: 24,
        restDelta: 0.001,
    })

    const lineHeight = useTransform(smoothProgress, [0, 1], ['0%', '100%'])
    const tipOpacity = useTransform(smoothProgress, [0, 0.04, 0.96, 1], [0, 1, 1, 0.85])

    return (
        <section id="experience" ref={sectionRef} className="section-padding bg-primary-100/30">
            <div className="section-container">
                {/* Section Header */}
                <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                    animate={prefersReducedMotion || headerInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                    transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
                    className="mb-16"
                >
                    <span className="section-label">Experience</span>
                    <h2 className="section-title">
                        My{' '}
                        <span className="section-title-accent">journey</span>
                    </h2>
                </motion.div>

                {/* Scroll-Linked Vertical Timeline */}
                <div ref={timelineRef} className="relative max-w-3xl">
                    {/* Vertical timeline track container */}
                    <div
                        aria-hidden="true"
                        className="absolute left-[9px] sm:left-[13px] top-6 bottom-8 w-[2px]"
                    >
                        {/* Static subtle background rail */}
                        <div className="absolute inset-0 rounded-full bg-border/50" />

                        {/* Progressive glowing scroll-driven timeline line */}
                        <motion.div
                            style={{
                                height: prefersReducedMotion ? '100%' : lineHeight,
                            }}
                            className="absolute top-0 left-0 right-0 rounded-full bg-gradient-to-b from-slate-dark via-slate-light to-text-primary shadow-[0_0_12px_rgb(var(--color-slate-light)/0.55)] origin-top z-10"
                        >
                            {/* Glowing leading tip */}
                            {!prefersReducedMotion && (
                                <motion.span
                                    style={{ opacity: tipOpacity }}
                                    className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-text-primary shadow-[0_0_14px_rgb(var(--color-text-primary)/0.9),0_0_24px_rgb(var(--color-slate-light)/0.8)]"
                                />
                            )}
                        </motion.div>
                    </div>

                    {/* Timeline Entries */}
                    {experiences.map((experience, index) => (
                        <TimelineItem
                            key={experience.id}
                            experience={experience}
                            index={index}
                            prefersReducedMotion={prefersReducedMotion}
                        />
                    ))}
                </div>

                {/* Education Section */}
                <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
                    className="mt-16 max-w-3xl"
                >
                    <h3 className="text-lg font-semibold text-text-primary mb-6">Education</h3>
                    <div className="space-y-4">
                        <TiltCard className="card group overflow-hidden" maxTilt={6} hoverLift={-5}>
                            <div
                                style={{ transform: 'translateZ(20px)' }}
                                className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2"
                            >
                                <div className="flex items-start gap-3">
                                    <div className="w-9 h-9 rounded-xl bg-accent-darker/80 border border-border flex items-center justify-center text-slate group-hover:text-text-primary group-hover:scale-110 transition-all duration-300 mt-0.5">
                                        <HiAcademicCap className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <h4 className="font-medium text-text-primary group-hover:text-slate transition-colors duration-300">
                                            Bachelor's Degree in Computer Science
                                        </h4>
                                        <p className="text-sm text-slate">Chitkara University</p>
                                    </div>
                                </div>
                                <span className="text-xs font-mono text-text-muted">2023 — 2027</span>
                            </div>
                            <p
                                style={{ transform: 'translateZ(14px)' }}
                                className="text-sm text-text-secondary mt-3"
                            >
                                Focused on software engineering, algorithms, and web technologies.
                                Graduated with honors and completed multiple capstone projects.
                            </p>
                        </TiltCard>

                        <TiltCard className="card group overflow-hidden" maxTilt={6} hoverLift={-5}>
                            <div
                                style={{ transform: 'translateZ(20px)' }}
                                className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2"
                            >
                                <div className="flex items-start gap-3">
                                    <div className="w-9 h-9 rounded-xl bg-accent-darker/80 border border-border flex items-center justify-center text-slate group-hover:text-text-primary group-hover:scale-110 transition-all duration-300 mt-0.5">
                                        <HiAcademicCap className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <h4 className="font-medium text-text-primary group-hover:text-slate transition-colors duration-300">
                                            High School Diploma
                                        </h4>
                                        <p className="text-sm text-slate">Lord Mahavir Jain Public School</p>
                                    </div>
                                </div>
                                <span className="text-xs font-mono text-text-muted">2009 — 2023</span>
                            </div>
                            <p
                                style={{ transform: 'translateZ(14px)' }}
                                className="text-sm text-text-secondary mt-3"
                            >
                                Completed secondary education with focus on science and mathematics.
                                Participated in various coding competitions and technical activities.
                            </p>
                        </TiltCard>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}

export default Experience
