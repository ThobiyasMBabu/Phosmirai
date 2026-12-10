# RobotCompanion

Install (React 19):  npm i three @react-three/fiber@9 @react-three/drei@10
Install (React 18):  npm i three @react-three/fiber@8 @react-three/drei@9   (three >= 0.163 recommended)

Drop the `robot/` folder into `src/components/`, then place it inside any section:

    import RobotCompanion from '../components/robot/RobotCompanion'

    <section className="relative ...">
      {/* ...existing content untouched... */}
      <RobotCompanion
        className="absolute right-0 bottom-0 w-[260px] h-[340px] md:w-[360px] md:h-[460px]"
        label="Animated AI companion"
      />
    </section>

Force a state from anywhere (e.g. while a form is submitting):
    <RobotCompanion state={sending ? 'thinking' : undefined} />

Files
  RobotCompanion.jsx       public component (lazy load, cursor tracking, reduced motion)
  RobotScene.jsx           Canvas, studio reflections, responsive fit
  RobotModel.jsx           geometry + materials only
  useRobotAnimator.js      all animation logic (blink, float, follow, transitions)
  useRobotState.js         state machine (idle/attention/greeting/thinking/sleeping/active)
  robotStates.js           per-state targets: edit these to retune a state
  robotTheme.js            colours (PHOSMIRAI palette)
  RobotLights.jsx          light rig (dimmed by Sleeping)
  RobotPlayground.jsx      optional dev page with state buttons
