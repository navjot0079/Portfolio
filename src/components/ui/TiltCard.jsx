import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform, useMotionTemplate } from 'framer-motion'

/**
 * Interactive 3D tilt card with spring physics and cursor-tracking spotlight.
 */
const TiltCard = ({
    children,
    className = '',
    maxTilt = 8,
    hoverLift = -6,
    hoverScale = 1.015,
    spotlightColor = 'rgba(148, 163, 184, 0.14)',
    onClick,
}) => {
    const cardRef = useRef(null)

    const mouseX = useMotionValue(0)
    const mouseY = useMotionValue(0)
    const spotX = useMotionValue(50)
    const spotY = useMotionValue(50)
    const spotOpacity = useMotionValue(0)

    const springConfig = { stiffness: 260, damping: 22, mass: 0.6 }
    const smoothX = useSpring(mouseX, springConfig)
    const smoothY = useSpring(mouseY, springConfig)
    const smoothOpacity = useSpring(spotOpacity, { stiffness: 200, damping: 25 })

    const rotateX = useTransform(smoothY, [-0.5, 0.5], [maxTilt, -maxTilt])
    const rotateY = useTransform(smoothX, [-0.5, 0.5], [-maxTilt, maxTilt])

    const spotlight = useMotionTemplate`radial-gradient(380px circle at ${spotX}% ${spotY}%, ${spotlightColor}, transparent 75%)`

    const handleMouseMove = (e) => {
        const rect = cardRef.current?.getBoundingClientRect()
        if (!rect) return

        const relX = (e.clientX - rect.left) / rect.width
        const relY = (e.clientY - rect.top) / rect.height

        mouseX.set(relX - 0.5)
        mouseY.set(relY - 0.5)
        spotX.set(relX * 100)
        spotY.set(relY * 100)
        spotOpacity.set(1)
    }

    const handleMouseLeave = () => {
        mouseX.set(0)
        mouseY.set(0)
        spotOpacity.set(0)
    }

    return (
        <div style={{ perspective: 1000 }} className="h-full">
            <motion.div
                ref={cardRef}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                onClick={onClick}
                style={{
                    rotateX,
                    rotateY,
                    transformStyle: 'preserve-3d',
                }}
                whileHover={{ y: hoverLift, scale: hoverScale }}
                transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                className={`relative h-full will-change-transform ${className}`}
            >
                {/* Dynamic cursor spotlight */}
                <motion.div
                    aria-hidden="true"
                    style={{
                        background: spotlight,
                        opacity: smoothOpacity,
                    }}
                    className="pointer-events-none absolute inset-0 rounded-[inherit] z-0 transition-opacity duration-300"
                />

                {/* Content layer */}
                <div style={{ transformStyle: 'preserve-3d' }} className="relative z-10 h-full flex flex-col">
                    {children}
                </div>
            </motion.div>
        </div>
    )
}

export default TiltCard
