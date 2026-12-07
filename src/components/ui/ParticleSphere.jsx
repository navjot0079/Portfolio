import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion, useMediaQuery } from '../../hooks/useUtils'

/**
 * Interactive hollow 3D sphere composed of square pixel particles.
 * Rotates smoothly, responds to cursor proximity/movement on desktop,
 * adapts to day/night theme, and pauses when out of viewport.
 */
const ParticleSphere = ({ className = '' }) => {
    const containerRef = useRef(null)
    const canvasRef = useRef(null)
    const prefersReducedMotion = usePrefersReducedMotion()
    const isMobile = useMediaQuery('(max-width: 768px)')
    const isCoarsePointer = useMediaQuery('(pointer: coarse)')

    useEffect(() => {
        const container = containerRef.current
        const canvas = canvasRef.current
        if (!container || !canvas) return

        const ctx = canvas.getContext('2d', { alpha: true })
        if (!ctx) return

        const disableCursorForce = prefersReducedMotion || isMobile || isCoarsePointer
        const particleCount = isMobile ? 340 : 620

        // Generate evenly distributed hollow shell points (Fibonacci sphere)
        const goldenAngle = Math.PI * (3 - Math.sqrt(5))
        const particles = Array.from({ length: particleCount }, (_, i) => {
            const y = 1 - (i / (particleCount - 1)) * 2
            const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y))
            const theta = goldenAngle * i

            const x = Math.cos(theta) * radiusAtY
            const z = Math.sin(theta) * radiusAtY

            return {
                x,
                y,
                z,
                size: 1.7 + ((i * 73) % 100) / 100 * 1.6,
                alphaBias: 0.72 + ((i * 37) % 100) / 100 * 0.28,
                isGlow: i % 8 === 0,
                isBright: i % 4 === 0,
                ox: 0,
                oy: 0,
                vx: 0,
                vy: 0,
            }
        })

        // Read theme palette from CSS custom properties
        const readThemePalette = () => {
            const isLight = document.documentElement.dataset.theme === 'light'
            const styles = getComputedStyle(document.documentElement)
            const parseRgb = (varName, fallback) => {
                const raw = styles.getPropertyValue(varName).trim()
                if (!raw) return fallback
                const parts = raw.split(/\s+/).map(Number)
                return parts.length >= 3 && parts.every((n) => !Number.isNaN(n))
                    ? parts.slice(0, 3)
                    : fallback
            }

            return {
                isLight,
                accent: parseRgb('--color-slate', isLight ? [86, 104, 122] : [112, 128, 144]),
                accentLight: parseRgb('--color-slate-light', isLight ? [112, 128, 144] : [120, 144, 160]),
                highlight: isLight ? [51, 65, 85] : [208, 218, 228],
            }
        }

        let palette = readThemePalette()
        const themeObserver = new MutationObserver(() => {
            palette = readThemePalette()
            if (prefersReducedMotion) drawFrame(0)
        })
        themeObserver.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ['data-theme'],
        })

        let width = 320
        let height = 320
        let dpr = 1

        const updateSize = () => {
            const rect = container.getBoundingClientRect()
            width = Math.max(200, Math.floor(rect.width))
            height = Math.max(200, Math.floor(rect.height))
            dpr = Math.min(window.devicePixelRatio || 1, 2)
            canvas.width = Math.floor(width * dpr)
            canvas.height = Math.floor(height * dpr)
            canvas.style.width = `${width}px`
            canvas.style.height = `${height}px`
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
            if (prefersReducedMotion) drawFrame(0)
        }

        // Cursor state relative to canvas
        const pointer = {
            active: false,
            x: 0,
            y: 0,
            vx: 0,
            vy: 0,
        }

        const handlePointerMove = (e) => {
            if (disableCursorForce) return
            const rect = canvas.getBoundingClientRect()
            const nextX = e.clientX - rect.left
            const nextY = e.clientY - rect.top
            if (pointer.active) {
                pointer.vx = Math.max(-24, Math.min(24, nextX - pointer.x))
                pointer.vy = Math.max(-24, Math.min(24, nextY - pointer.y))
            }
            pointer.x = nextX
            pointer.y = nextY
            pointer.active = true
        }

        const handlePointerLeave = () => {
            pointer.active = false
            pointer.vx = 0
            pointer.vy = 0
        }

        let angleY = 0.4
        let angleX = 0.28
        let lastTime = performance.now()
        let rafId = null
        let isVisible = true
        let isTabVisible = !document.hidden

        const projected = new Array(particleCount)

        function drawFrame(dt) {
            ctx.clearRect(0, 0, width, height)

            const cx = width / 2
            const cy = height / 2
            const radius = Math.min(width, height) * 0.37
            const fov = radius * 3.1

            // Subtle hollow ambient aura behind sphere rim
            const aura = ctx.createRadialGradient(cx, cy, radius * 0.35, cx, cy, radius * 1.25)
            const [ar, ag, ab] = palette.accent
            aura.addColorStop(0, `rgba(${ar}, ${ag}, ${ab}, 0)`)
            aura.addColorStop(0.72, `rgba(${ar}, ${ag}, ${ab}, ${palette.isLight ? 0.08 : 0.07})`)
            aura.addColorStop(1, `rgba(${ar}, ${ag}, ${ab}, 0)`)
            ctx.fillStyle = aura
            ctx.beginPath()
            ctx.arc(cx, cy, radius * 1.25, 0, Math.PI * 2)
            ctx.fill()

            const cosY = Math.cos(angleY)
            const sinY = Math.sin(angleY)
            const cosX = Math.cos(angleX)
            const sinX = Math.sin(angleX)

            const interactionRadius = Math.max(95, radius * 0.85)
            const dtFactor = Math.min(dt / 16.67, 2.5)

            for (let i = 0; i < particleCount; i++) {
                const p = particles[i]

                // Rotate around Y axis then tilt around X axis
                const x1 = p.x * cosY - p.z * sinY
                const z1 = p.z * cosY + p.x * sinY
                const y2 = p.y * cosX - z1 * sinX
                const z2 = z1 * cosX + p.y * sinX

                const worldX = x1 * radius
                const worldY = y2 * radius
                const worldZ = z2 * radius

                const perspective = fov / (fov + worldZ)
                const baseScreenX = cx + worldX * perspective
                const baseScreenY = cy + worldY * perspective

                if (!disableCursorForce) {
                    if (pointer.active) {
                        const dx = baseScreenX + p.ox - pointer.x
                        const dy = baseScreenY + p.oy - pointer.y
                        const distSq = dx * dx + dy * dy
                        if (distSq < interactionRadius * interactionRadius) {
                            const dist = Math.sqrt(distSq) || 0.001
                            const falloff = 1 - dist / interactionRadius
                            const pushStrength = falloff * falloff * 1.85 * dtFactor
                            // Combine radial force-field repulsion + subtle cursor directional drift
                            p.vx += (dx / dist) * pushStrength + pointer.vx * falloff * 0.085
                            p.vy += (dy / dist) * pushStrength + pointer.vy * falloff * 0.085
                        }
                    }

                    // Smooth spring back to spherical shell
                    p.vx += -p.ox * 0.065 * dtFactor
                    p.vy += -p.oy * 0.065 * dtFactor
                    p.vx *= 0.84
                    p.vy *= 0.84
                    p.ox = Math.max(-28, Math.min(28, p.ox + p.vx))
                    p.oy = Math.max(-28, Math.min(28, p.oy + p.vy))
                }

                projected[i] = {
                    sx: baseScreenX + p.ox,
                    sy: baseScreenY + p.oy,
                    z: z2, // -1 (front) to +1 (back) — wait: let's check perspective sign
                    perspective,
                    particle: p,
                }
            }

            // Decay cursor velocity gently
            pointer.vx *= 0.85
            pointer.vy *= 0.85

            // Sort back-to-front (larger z = farther away)
            projected.sort((a, b) => b.z - a.z)

            for (let i = 0; i < particleCount; i++) {
                const item = projected[i]
                const p = item.particle
                // depth: 0 (far back) -> 1 (closest front)
                const depth = Math.max(0, Math.min(1, (1 - item.z) * 0.5))

                // Hollow depth curve: back hemisphere is noticeably dimmer than front rim/face
                const baseAlpha = palette.isLight
                    ? 0.14 + Math.pow(depth, 1.5) * 0.78
                    : 0.12 + Math.pow(depth, 1.65) * 0.84
                const alpha = Math.min(1, baseAlpha * p.alphaBias)

                const pixelSize = p.size * (0.62 + depth * 0.65) * item.perspective
                const [r, g, b] = p.isBright && depth > 0.55
                    ? palette.highlight
                    : depth > 0.45
                        ? palette.accentLight
                        : palette.accent

                // Subtle pixel glow on selected front-hemisphere particles
                if (p.isGlow && depth > 0.48) {
                    const haloSize = pixelSize * 2.5
                    ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${(alpha * 0.22).toFixed(3)})`
                    ctx.fillRect(
                        item.sx - haloSize / 2,
                        item.sy - haloSize / 2,
                        haloSize,
                        haloSize
                    )
                }

                ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`
                ctx.fillRect(
                    Math.round(item.sx - pixelSize / 2),
                    Math.round(item.sy - pixelSize / 2),
                    pixelSize,
                    pixelSize
                )
            }
        }

        const tick = (now) => {
            if (!isVisible || !isTabVisible || prefersReducedMotion) {
                rafId = null
                return
            }

            const dt = Math.min(40, Math.max(4, now - lastTime))
            lastTime = now

            // Continuous slow rotation
            angleY += dt * 0.00028
            angleX = 0.26 + Math.sin(now * 0.00035) * 0.08

            drawFrame(dt)
            rafId = requestAnimationFrame(tick)
        }

        const startLoop = () => {
            if (prefersReducedMotion) {
                drawFrame(0)
                return
            }
            if (!rafId && isVisible && isTabVisible) {
                lastTime = performance.now()
                rafId = requestAnimationFrame(tick)
            }
        }

        const stopLoop = () => {
            if (rafId) {
                cancelAnimationFrame(rafId)
                rafId = null
            }
        }

        const resizeObserver = new ResizeObserver(updateSize)
        resizeObserver.observe(container)
        updateSize()

        const intersectionObserver = new IntersectionObserver(
            ([entry]) => {
                isVisible = entry.isIntersecting
                if (isVisible) {
                    startLoop()
                } else {
                    stopLoop()
                }
            },
            { threshold: 0.05 }
        )
        intersectionObserver.observe(container)

        const handleVisibilityChange = () => {
            isTabVisible = !document.hidden
            if (isTabVisible) {
                startLoop()
            } else {
                stopLoop()
            }
        }
        document.addEventListener('visibilitychange', handleVisibilityChange)

        if (!disableCursorForce) {
            container.addEventListener('pointermove', handlePointerMove, { passive: true })
            container.addEventListener('pointerleave', handlePointerLeave)
        }

        startLoop()

        return () => {
            stopLoop()
            resizeObserver.disconnect()
            intersectionObserver.disconnect()
            themeObserver.disconnect()
            document.removeEventListener('visibilitychange', handleVisibilityChange)
            container.removeEventListener('pointermove', handlePointerMove)
            container.removeEventListener('pointerleave', handlePointerLeave)
        }
    }, [prefersReducedMotion, isMobile, isCoarsePointer])

    return (
        <div
            ref={containerRef}
            className={`relative w-full max-w-[430px] aspect-square mx-auto select-none ${className}`}
            aria-label="Interactive hollow pixel particle sphere"
            role="img"
        >
            <canvas
                ref={canvasRef}
                className="block w-full h-full touch-pan-y"
            />
        </div>
    )
}

export default ParticleSphere
