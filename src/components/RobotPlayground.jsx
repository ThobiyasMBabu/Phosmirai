import { useState } from 'react'
import RobotCompanion, { ROBOT_STATES } from './RobotCompanion'

// Dev-only page for previewing states. Not used by the site itself.
export default function RobotPlayground() {
  const [forced, setForced] = useState(undefined)
  const [current, setCurrent] = useState('idle')

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        gap: 16,
        padding: 24,
        background: 'radial-gradient(circle at 50% 30%, #102B50, #071B3A 70%)',
        color: '#fff',
        fontFamily: 'system-ui, sans-serif',
      }}
    >
      <RobotCompanion
        className="robot-playground"
        style={{ width: 'min(90vw, 420px)', height: 'min(70vh, 520px)' }}
        state={forced}
        onStateChange={setCurrent}
        label="Animated AI robot companion"
      />
      <p style={{ margin: 0 }}>
        State: <strong>{current}</strong> {forced ? '(forced)' : '(automatic)'}
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center' }}>
        <button onClick={() => setForced(undefined)}>auto</button>
        {ROBOT_STATES.map((s) => (
          <button key={s} onClick={() => setForced(s)}>
            {s}
          </button>
        ))}
      </div>
    </div>
  )
}
