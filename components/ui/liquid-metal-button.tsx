'use client'

import { liquidMetalFragmentShader, ShaderMount } from '@paper-design/shaders'
import type React from 'react'
import { useEffect, useMemo, useRef, useState } from 'react'

interface LiquidMetalButtonProps {
  label?: string
  href?: string
  onClick?: () => void
  /** Optional explicit width in px. Falls back to a width computed from the label. */
  width?: number
  target?: string
  ariaLabel?: string
}

export function LiquidMetalButton({
  label = 'Get Started',
  href,
  onClick,
  width,
  target,
  ariaLabel,
}: LiquidMetalButtonProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [isPressed, setIsPressed] = useState(false)
  const [ripples, setRipples] = useState<
    Array<{ x: number; y: number; id: number }>
  >([])
  const shaderRef = useRef<HTMLDivElement>(null)
  // biome-ignore lint/suspicious/noExplicitAny: External library without types
  const shaderMount = useRef<any>(null)
  const rootRef = useRef<HTMLDivElement>(null)
  const rippleId = useRef(0)

  const dimensions = useMemo(() => {
    const computed = width ?? Math.max(150, label.length * 10 + 56)
    return {
      width: computed,
      height: 52,
      innerWidth: computed - 4,
      innerHeight: 48,
      shaderWidth: computed,
      shaderHeight: 52,
    }
  }, [width, label])

  useEffect(() => {
    const styleId = 'shader-canvas-style-liquid'
    if (!document.getElementById(styleId)) {
      const style = document.createElement('style')
      style.id = styleId
      style.textContent = `
        .shader-container-liquid canvas {
          width: 100% !important;
          height: 100% !important;
          display: block !important;
          position: absolute !important;
          top: 0 !important;
          left: 0 !important;
          border-radius: 100px !important;
        }
        @keyframes liquid-ripple {
          0% { transform: translate(-50%, -50%) scale(0); opacity: 0.6; }
          100% { transform: translate(-50%, -50%) scale(4); opacity: 0; }
        }
      `
      document.head.appendChild(style)
    }

    if (shaderRef.current) {
      if (shaderMount.current?.destroy) {
        shaderMount.current.destroy()
      }
      try {
        shaderMount.current = new ShaderMount(
          shaderRef.current,
          liquidMetalFragmentShader,
          {
            u_repetition: 4,
            u_softness: 0.5,
            u_shiftRed: 0.3,
            u_shiftBlue: 0.3,
            u_distortion: 0,
            u_contour: 0,
            u_angle: 45,
            u_scale: 8,
            u_shape: 1,
            u_offsetX: 0.1,
            u_offsetY: -0.1,
          },
          undefined,
          0.6,
        )
      } catch (error) {
        console.error('[v0] Failed to load shader:', error)
      }
    }

    return () => {
      if (shaderMount.current?.destroy) {
        shaderMount.current.destroy()
        shaderMount.current = null
      }
    }
  }, [])

  const handleMouseEnter = () => {
    setIsHovered(true)
    shaderMount.current?.setSpeed?.(1)
  }

  const handleMouseLeave = () => {
    setIsHovered(false)
    setIsPressed(false)
    shaderMount.current?.setSpeed?.(0.6)
  }

  const handleClick = (e: React.MouseEvent<HTMLElement>) => {
    if (shaderMount.current?.setSpeed) {
      shaderMount.current.setSpeed(2.4)
      setTimeout(() => {
        shaderMount.current?.setSpeed?.(isHovered ? 1 : 0.6)
      }, 300)
    }

    if (rootRef.current) {
      const rect = rootRef.current.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      const ripple = { x, y, id: rippleId.current++ }
      setRipples((prev) => [...prev, ripple])
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== ripple.id))
      }, 600)
    }

    onClick?.()
  }

  const interactionProps = {
    onClick: handleClick,
    onMouseEnter: handleMouseEnter,
    onMouseLeave: handleMouseLeave,
    onMouseDown: () => setIsPressed(true),
    onMouseUp: () => setIsPressed(false),
    'aria-label': ariaLabel ?? label,
    style: {
      position: 'absolute' as const,
      top: 0,
      left: 0,
      width: `${dimensions.width}px`,
      height: `${dimensions.height}px`,
      background: 'transparent',
      border: 'none',
      cursor: 'pointer',
      outline: 'none',
      zIndex: 40,
      overflow: 'hidden' as const,
      borderRadius: '100px',
    },
  }

  const overlay = (
    <>
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          style={{
            position: 'absolute',
            left: `${ripple.x}px`,
            top: `${ripple.y}px`,
            width: '20px',
            height: '20px',
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(255,255,255,0.5) 0%, rgba(255,255,255,0) 70%)',
            pointerEvents: 'none',
            animation: 'liquid-ripple 0.6s ease-out',
          }}
        />
      ))}
    </>
  )

  return (
    <div className="relative inline-block" ref={rootRef}>
      <div style={{ perspective: '1000px', perspectiveOrigin: '50% 50%' }}>
        <div
          style={{
            position: 'relative',
            width: `${dimensions.width}px`,
            height: `${dimensions.height}px`,
            transformStyle: 'preserve-3d',
          }}
        >
          {/* Label layer */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: `${dimensions.width}px`,
              height: `${dimensions.height}px`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: 'translateZ(20px)',
              zIndex: 30,
              pointerEvents: 'none',
            }}
          >
            <span
              style={{
                fontSize: '15px',
                color: '#ede6d6',
                fontWeight: 500,
                letterSpacing: '0.01em',
                textShadow: '0px 1px 3px rgba(0,0,0,0.6)',
                whiteSpace: 'nowrap',
              }}
            >
              {label}
            </span>
          </div>

          {/* Base pill */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: `${dimensions.width}px`,
              height: `${dimensions.height}px`,
              transform: `translateZ(10px) ${isPressed ? 'translateY(1px) scale(0.98)' : 'translateY(0) scale(1)'}`,
              zIndex: 20,
              transition: 'transform 0.15s cubic-bezier(0.4, 0, 0.2, 1)',
            }}
          >
            <div
              style={{
                width: `${dimensions.innerWidth}px`,
                height: `${dimensions.innerHeight}px`,
                margin: '2px',
                borderRadius: '100px',
                background:
                  'linear-gradient(180deg, #1b3d3a 0%, #0d2430 100%)',
              }}
            />
          </div>

          {/* Shader layer */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: `${dimensions.width}px`,
              height: `${dimensions.height}px`,
              transform: `translateZ(0px) ${isPressed ? 'translateY(1px) scale(0.98)' : 'translateY(0) scale(1)'}`,
              zIndex: 10,
              transition: 'transform 0.15s cubic-bezier(0.4, 0, 0.2, 1)',
            }}
          >
            <div
              style={{
                height: `${dimensions.height}px`,
                width: `${dimensions.width}px`,
                borderRadius: '100px',
                boxShadow: isPressed
                  ? '0px 0px 0px 1px rgba(13,36,48,0.5), 0px 1px 2px 0px rgba(0,0,0,0.3)'
                  : isHovered
                    ? '0px 0px 0px 1px rgba(13,36,48,0.4), 0px 12px 24px -6px rgba(13,36,48,0.35)'
                    : '0px 0px 0px 1px rgba(13,36,48,0.3), 0px 18px 40px -10px rgba(13,36,48,0.28)',
                transition: 'box-shadow 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
              }}
            >
              <div
                ref={shaderRef}
                className="shader-container-liquid"
                style={{
                  borderRadius: '100px',
                  overflow: 'hidden',
                  position: 'relative',
                  width: `${dimensions.shaderWidth}px`,
                  maxWidth: `${dimensions.shaderWidth}px`,
                  height: `${dimensions.shaderHeight}px`,
                  opacity: 0.85,
                }}
              />
            </div>
          </div>

          {/* Interactive surface */}
          {href ? (
            <a href={href} target={target} {...interactionProps}>
              {overlay}
            </a>
          ) : (
            <button type="button" {...interactionProps}>
              {overlay}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
