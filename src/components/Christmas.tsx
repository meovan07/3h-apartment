import { useEffect, useRef } from 'react'
import styles from './Christmas.module.css'

export function Snowfall() {
  return (
    <div aria-hidden="true" className={styles.snow}>
      {Array.from({ length: 42 }, (_, i) => (
        <i
          key={i}
          style={{
            left: ((i * 37) % 99) + '%',
            width: 2 + (i % 4) + 'px',
            animationDuration: 8 + (i % 6) + 's',
            animationDelay: -i * 1.79 + 's',
          }}
        />
      ))}
    </div>
  )
}

export function ChristmasTrail() {
  const scene = useRef<SVGSVGElement>(null)
  useEffect(() => {
    const svg = scene.current!
    const parts: Record<string, SVGElement> = {}
    svg.querySelectorAll<SVGElement>('[data-part]').forEach((el) => {
      parts[el.dataset.part!] = el
    })
    const tr = (part: string, value: string) => parts[part].setAttribute('transform', value)
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let width = 0,
      frame = 0,
      visible = false
    // Work in a 112-unit-high coordinate system so the stride scales with the village.
    function paint(t: number) {
      const dist = Math.max(0, width - 290),
        duration = Math.max(4, dist / 92),
        steps = 2 * Math.round(dist / 42)
      const a = t % (duration + 0.32),
        b = Math.floor(t / (duration + 0.32)) % 2 ? -1 : 1,
        u = Math.min(1, a / duration),
        x = 100 + dist * (b > 0 ? u : 1 - u),
        ph = u * steps * Math.PI,
        c = Math.cos(ph),
        s = Math.sin(ph),
        turn = a < duration ? 1 : Math.cos(((a - duration) * Math.PI) / 0.32)
      tr('walk', 'translate(' + x + ' 98)')
      tr('santa', 'scale(' + b * turn * 0.22 + ' .22)')
      const dy = -9 * s * s
      tr('body', 'translate(0 ' + dy + ')')
      tr('bag', 'rotate(' + 4 * c + ' -35 -160)')
      tr('arm', 'rotate(' + (12 * c + 6 * Math.sin(t * 6.28)) + ' 12 -173)')
      for (let i = 0; i < 2; i++) {
        const k = i ? 1 : -1,
          lift = Math.max(0, s * k),
          fx = -k * c * 40 + k * 10,
          fy = -4 - 22 * lift
        parts['leg' + i].setAttribute(
          'd',
          `M${k * 12} ${dy - 99} L${fx * 0.52 + lift * 28} ${(fy + dy - 99) / 2} L${fx} ${fy}`
        )
        tr('boot' + i, `translate(${fx} ${fy}) rotate(${lift * 17})`)
      }
    }
    function tick(ms: number) {
      paint(ms / 1000)
      frame = requestAnimationFrame(tick)
    }
    function update() {
      cancelAnimationFrame(frame)
      if (!visible || !width) return
      if (reduced.matches) paint(1)
      else frame = requestAnimationFrame(tick)
    }
    const resize = new ResizeObserver(() => {
      if (!svg.clientHeight) return
      width = (svg.clientWidth * 112) / svg.clientHeight
      svg.setAttribute('viewBox', '0 0 ' + width + ' 112')
      update()
    })
    const observe = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      update()
    })
    resize.observe(svg)
    observe.observe(svg)
    reduced.addEventListener('change', update)
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      observe.disconnect()
      reduced.removeEventListener('change', update)
    }
  }, [])
  return (
    <div className={styles.trail} aria-hidden="true">
      <svg ref={scene} className={styles.walker} viewBox="0 0 1360 112">
        <g data-part="walk" transform="translate(120 98)">
          <ellipse rx="27" ry="3" fill="#81431e" opacity=".19" />
          <g data-part="santa" transform="scale(.22)">
            <g fill="none" strokeWidth="15">
              <path data-part="leg0" stroke="#a9190e" />
              <path data-part="leg1" stroke="#e62a11" />
            </g>
            <g fill="#281d17">
              <path data-part="boot0" d="M-10 -22H9V-6Q37 -14 39 4H-10Z" />
              <path data-part="boot1" d="M-10 -22H9V-6Q37 -14 39 4H-10Z" />
            </g>
            <g data-part="body" fill="#eb2b14">
              <g data-part="bag">
                <g transform="translate(-139 -191) rotate(-14)">
                  <path fill="#ffbf07" d="M0 0H64V50H0Z" />
                  <path fill="#ff7145" d="M60 8H101V53H60Z" />
                  <path stroke="#941b11" strokeWidth="7" d="M30 0V50M80 8V52" />
                  <path
                    d="M30 0Q-10 -24 15 -27Q28 -25 30 0Q43 -37 54 -19Q60 -5 30 0"
                    stroke="#ffc200"
                    strokeWidth="6"
                    fill="none"
                  />
                </g>
                <path fill="#c7210e" d="M-36 -175Q-167 -178 -166 -106Q-160 -35 -36 -78L-13 -168Z" />
                <path
                  stroke="#ffefcd"
                  strokeWidth="5"
                  d="M-114 -143V-83M-144 -113H-84M-135 -134L-93 -92M-135 -92L-93 -134"
                />
              </g>
              <g data-part="arm">
                <path d="M12 -173L58 -149L83 -183" fill="none" stroke="#df2510" strokeWidth="25" />
                <path d="M73 -176Q65 -212 80 -194Q101 -226 107 -202Q113 -189 85 -172Z" />
                <path d="M65 -182L85 -166" stroke="#fff1cf" strokeWidth="13" />
              </g>
              <path d="M-25 -202L-79 -88H76L25 -208Z" />
              <path d="M-73 -102H68L76 -86H-81Z" fill="#ffedca" />
              <path d="M-57 -128H56L62 -112H-65Z" fill="#361e14" />
              <rect
                x="15"
                y="-129"
                width="24"
                height="18"
                stroke="gold"
                strokeWidth="5"
                fill="#3c1d11"
              />
              <path d="M-27 -173L-62 -143L-22 -126" stroke="#a81c0a" strokeWidth="23" fill="none" />
              <path stroke="#fff1cf" strokeWidth="15" d="M-43 -126L-36 -145" />
              <path fill="#ffecc6" d="M-43 -229L19 -256L53 -125L-34 -187Z" />
              <circle cx="-1" cy="-234" r="36" fill="#ffbb81" />
              <path d="M-31 -225L34 -238L43 -183L-14 -192Z" fill="#fff0cf" />
              <path d="M-116 -294L17 -269L-42 -241Z" />
              <circle cx="-116" cy="-294" r="15" fill="#fff1cc" />
              <path stroke="#fff1cc" strokeWidth="18" d="M-55 -241L28 -274" />
              <circle cx="-7" cy="-240" r="4" fill="#231813" />
              <circle cx="16" cy="-247" r="4" fill="#231813" />
              <path fill="coral" d="M14 -233L67 -246L22 -221Z" />
              <path d="M-12 -216Q4 -191 19 -216" fill="none" stroke="#321c12" strokeWidth="5" />
            </g>
          </g>
        </g>
      </svg>
    </div>
  )
}
