// Pure data describing each behaviour state. The animator eases every numeric
// parameter toward the active state's targets, so changing a value here changes
// both the look of the state and the feel of the transition into it.

export const ROBOT_STATES = ['idle', 'attention', 'greeting', 'thinking', 'sleeping', 'active']

const base = {
  // eyes / face
  glow: 0.6, // eye + LED brightness (0..1.2)
  eyeOpen: 1, // vertical eye scale (blinks multiply this)
  eyeWide: 1, // horizontal eye scale
  smile: 1, // mouth scale
  gazeX: 0, // eyes look sideways (-1..1)
  gazeY: 0, // eyes look up (+) / down (-)

  // head
  follow: 0, // how strongly head follows the cursor
  idleLook: 1, // slow idle head sweep amount
  pitch: 0, // + looks down
  roll: 0, // head tilt

  // body
  floatAmp: 1,
  floatSpeed: 1,
  breath: 1,
  sway: 1,
  shrug: 0, // shoulders up (+) / down (-)
  lean: 0, // torso leans toward viewer

  // lights
  light: 1, // scene light multiplier (sleeping dims it)
  antenna: 0.5,
  core: 0.6, // chest core brightness

  // how quickly we ease toward this state (higher = snappier)
  response: 4,
}

export const STATE_CONFIG = {
  idle: { ...base },

  attention: {
    ...base,
    glow: 0.8, eyeOpen: 1.04, follow: 1, idleLook: 0, floatAmp: 0.8,
    antenna: 0.6, core: 0.7, response: 5,
  },

  greeting: {
    ...base,
    glow: 1, eyeOpen: 0.82, eyeWide: 1.12, smile: 1.45, follow: 0.35, idleLook: 0.2,
    shrug: 1, antenna: 1, core: 1, response: 7,
  },

  thinking: {
    ...base,
    glow: 0.65, eyeOpen: 0.9, smile: 0.55, gazeX: -0.55, gazeY: 0.6,
    follow: 0.12, idleLook: 0.15, pitch: -0.1, roll: 0.2,
    antenna: 1, core: 0.9, response: 3.2,
  },

  sleeping: {
    ...base,
    glow: 0.1, eyeOpen: 0.03, smile: 0.4, follow: 0, idleLook: 0,
    pitch: 0.34, roll: 0.06, floatAmp: 0.35, floatSpeed: 0.55, breath: 1.8, sway: 0.3,
    shrug: -0.6, light: 0.32, antenna: 0.05, core: 0.12,
    response: 1.5, // slow = eyes close and lights dim gradually
  },

  active: {
    ...base,
    glow: 1, eyeOpen: 1.12, eyeWide: 1.04, smile: 1.15, follow: 1.15, idleLook: 0,
    floatAmp: 1.1, lean: 1, light: 1.18, antenna: 0.9, core: 1, response: 7,
  },
}

export const PARAM_KEYS = Object.keys(base).filter((k) => k !== 'response')

// easing
export const easeInOutSine = (x) => -(Math.cos(Math.PI * x) - 1) / 2
export const easeOutCubic = (x) => 1 - Math.pow(1 - x, 3)
export const easeInOutCubic = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2)
