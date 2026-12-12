import * as m from 'motion/react-m'

/** One subtle reveal per block. MotionConfig reducedMotion="user" drops the y-shift for reduced-motion users. */
export default function Reveal({ as = 'div', delay = 0, className = '', children, ...rest }) {
  const Comp = m[as]
  return (
    <Comp
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      {...rest}
    >
      {children}
    </Comp>
  )
}
