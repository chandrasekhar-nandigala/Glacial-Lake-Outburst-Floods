import React from 'react'

const starfieldStyle = {
  position: 'fixed',
  inset: 0,
  zIndex: 0,
  overflow: 'hidden',
  pointerEvents: 'none',
}

const starsA = {
  position: 'absolute',
  inset: 0,
  backgroundImage: `
    radial-gradient(1px 1px at 15% 25%, rgba(0,212,255,0.7) 0%, transparent 100%),
    radial-gradient(1px 1px at 75% 8%,  rgba(0,136,255,0.6) 0%, transparent 100%),
    radial-gradient(1.5px 1.5px at 45% 65%, rgba(0,212,255,0.5) 0%, transparent 100%),
    radial-gradient(1px 1px at 8% 78%,  rgba(255,255,255,0.4) 0%, transparent 100%),
    radial-gradient(1px 1px at 88% 45%, rgba(255,255,255,0.3) 0%, transparent 100%),
    radial-gradient(1px 1px at 32% 12%, rgba(0,230,118,0.4) 0%, transparent 100%),
    radial-gradient(1px 1px at 62% 88%, rgba(255,255,255,0.3) 0%, transparent 100%),
    radial-gradient(1px 1px at 55% 35%, rgba(168,85,247,0.4) 0%, transparent 100%)
  `,
  backgroundSize: '400px 400px',
  animation: 'twinkle 8s ease-in-out infinite alternate',
}

const starsB = {
  ...starsA,
  backgroundSize: '300px 300px',
  animation: 'twinkle 12s ease-in-out infinite alternate-reverse',
}

export default function Starfield() {
  return (
    <div style={starfieldStyle}>
      <div style={starsA} />
      <div style={starsB} />
      <style>{`
        @keyframes twinkle {
          0%   { opacity: 0.3; }
          100% { opacity: 1; }
        }
      `}</style>
    </div>
  )
}
