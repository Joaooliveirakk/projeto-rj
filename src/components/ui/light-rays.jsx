import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'

import { cn } from '@/lib/utils'

const createRays = (count, cycle) => {
  if (count <= 0) {
    return []
  }

  return Array.from({ length: count }, (_, index) => {
    const left = 8 + Math.random() * 84
    const rotate = -28 + Math.random() * 56
    const width = 160 + Math.random() * 160
    const swing = 0.8 + Math.random() * 1.8
    const delay = Math.random() * cycle
    const duration = cycle * (0.75 + Math.random() * 0.5)
    const intensity = 0.6 + Math.random() * 0.5

    return {
      id: `${index}-${Math.round(left * 10)}`,
      left,
      rotate,
      width,
      swing,
      delay,
      duration,
      intensity,
    }
  })
}

function Ray({ left, rotate, width, swing, delay, duration, intensity, reducedMotion }) {
  const shellStyle = {
    '--ray-left': `${left}%`,
    '--ray-width': `${width}px`,
  }

  if (reducedMotion) {
    return (
      <div className="light-rays__ray-shell" style={shellStyle}>
        <div
          className="light-rays__ray"
          style={{
            opacity: intensity * 0.22,
            transform: `rotate(${rotate}deg)`,
          }}
        />
      </div>
    )
  }

  return (
    <div className="light-rays__ray-shell" style={shellStyle}>
      <motion.div
        className="light-rays__ray"
        initial={{ rotate, opacity: 0 }}
        animate={{
          opacity: [0, intensity, 0],
          rotate: [rotate - swing, rotate + swing, rotate - swing],
        }}
        transition={{
          duration,
          repeat: Infinity,
          ease: 'easeInOut',
          delay,
          repeatDelay: duration * 0.1,
        }}
      />
    </div>
  )
}

export function LightRays({
  className,
  style,
  count = 7,
  color = 'rgba(160, 210, 255, 0.2)',
  blur = 36,
  speed = 14,
  length = '70vh',
  ...props
}) {
  const [rays, setRays] = useState([])
  const reducedMotion = useReducedMotion()
  const cycleDuration = Math.max(speed, 0.1)

  useEffect(() => {
    setRays(createRays(count, cycleDuration))
  }, [count, cycleDuration])

  return (
    <div
      className={cn('light-rays', className)}
      style={{
        '--light-rays-color': color,
        '--light-rays-blur': `${blur}px`,
        '--light-rays-length': length,
        ...style,
      }}
      {...props}
    >
      <div className="light-rays__layer">
        <div
          aria-hidden="true"
          className="light-rays__glow"
          style={{
            background:
              'radial-gradient(circle at 20% 15%, color-mix(in srgb, var(--light-rays-color) 45%, transparent), transparent 70%)',
          }}
        />
        <div
          aria-hidden="true"
          className="light-rays__glow"
          style={{
            background:
              'radial-gradient(circle at 80% 10%, color-mix(in srgb, var(--light-rays-color) 35%, transparent), transparent 75%)',
          }}
        />
        {rays.map((ray) => (
          <Ray key={ray.id} reducedMotion={reducedMotion} {...ray} />
        ))}
      </div>
    </div>
  )
}
