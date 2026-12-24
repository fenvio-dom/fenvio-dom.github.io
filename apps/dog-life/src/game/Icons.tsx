const heart = <path fill="#ff7465" d="M25 43C-14 17 13-5 25 13 40-5 62 18 25 43Z" />
const icons = {
  joy: heart,
  energy: <path fill="#ffcd3e" d="M29 3 9 29h14l-3 18 22-29H28Z" />,
  food: (
    <>
      <path fill="#fffaf0" d="M8 35C0 33 1 44 8 43c1 7 11 4 8-3l13-13-8-7Z" />
      <path fill="#ffae4e" d="M14 25C15 17 26-1 39 9c17 15-10 31-18 26Z" />
      <path d="M25 16q6-7 11-2" fill="none" stroke="#ffdf84" strokeWidth="4" />
    </>
  ),
  feed: (
    <>
      <path fill="#b86b32" d="M7 25Q4 15 13 15q2-7 9-3 6-10 12 1 10 0 9 13Z" />
      <path d="M16 19h1m9-2h1m8 2h1" strokeWidth="4" />
      <path fill="#ff7958" d="M8 23h34l5 15q0 6-43 2Z" />
      <rect x="5" y="20" width="40" height="7" rx="3" fill="#ffac64" />
      <path fill="white" strokeWidth="1.5" d="M20 32q-6-4-5 2-1 6 5 2h10q6 4 5-2 1-6-5-2Z" />
    </>
  ),
  play: (
    <>
      <circle cx="25" cy="25" r="20" fill="#51caca" />
      <path d="M7 17Q26 14 35 42Q20 50 8 36 2 28 7 17Z" fill="#ff7968" />
      <path d="M11 11q23 0 30 26l-6 5Q28 18 7 17Z" fill="#ffed99" />
      <ellipse cx="30" cy="13" rx="4.7" ry="2.5" transform="rotate(27 30 13)" stroke="none" fill="white" />
    </>
  ),
  pet: (
    <>
      <path
        fill="#ffc886"
        d="m10 34-5-9c-2-5 2-8 6-4l6 6-4-16q0-6 5-4l5 14-1-16q2-5 6-1l2 16 2-13q2-5 6 0l-1 16 4-8q5-4 6 2l-4 17c-3 17-25 16-33 0Z"
      />
      <g transform="translate(15 23) scale(.5)" strokeWidth="3">
        {heart}
      </g>
    </>
  ),
  sleep: (
    <>
      <path d="M25 6C-3 4-2 48 26 45q13-2 16-13C26 37 17 20 25 6Z" fill="#ffc83f" />
      <path d="m37 4 2 7 8 2-7 4-1 8-5-6-8 1 5-7-2-6 7 2Z" fill="#ffa344" />
    </>
  ),
  album: (
    <>
      <rect x="5" y="9" width="37" height="33" rx="5" transform="rotate(-9 25 25)" fill="#fbbe5a" />
      <g transform="rotate(8 25 25)">
        <rect x="10" y="6" width="35" height="36" rx="4" fill="#fffdf2" />
        <rect x="14" y="10" width="27" height="24" rx="2" fill="#88dcee" stroke="none" />
        <path d="m14 27 9-9 7 7 4-3 7 6v6H14Z" fill="#6fc490" stroke="none" />
        <circle cx="33" cy="16" r="4" fill="#ffda68" stroke="none" />
      </g>
    </>
  ),
  letter: (
    <>
      <rect x="4" y="10" width="42" height="31" rx="5" fill="#ffd583" />
      <path fill="#fff2bc" d="M5 13Q5 10 11 10H40q6 0 5 4L25 29Z" />
      <g transform="translate(13 15) scale(.49)" strokeWidth="4">
        {heart}
      </g>
    </>
  ),
  help: (
    <>
      <path d="M14 17c0-16 24-16 24-1 0 9-13 7-13 17" fill="none" strokeWidth="7" />
      <circle cx="25" cy="42" r="3" />
    </>
  ),
  paw: (
    <g fill="#523727" stroke="none">
      <path d="M9 39c0-7 10-18 16-18s17 12 17 18c0 10-12 4-17 4S9 50 9 39Z" />
      {[8, 19, 31, 42].map((x, i) => (
        <ellipse key={x} cx={x} cy={i === 0 || i === 3 ? 19 : 10} rx="5" ry="7" />
      ))}
    </g>
  ),
}
export function Icon({ name }: { name: keyof typeof icons }) {
  return (
    <svg
      className="toy"
      viewBox="0 0 50 50"
      stroke="#603e2a"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  )
}
