export default function Loading() {
  return (
    <main
      className="flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#F5F4F0] text-[#18181B]"
      role="status"
      aria-label="Loading"
    >
      <div className="relative flex flex-col items-center gap-4">
        <svg
          viewBox="0 0 150 150"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-20 w-20 overflow-visible"
          aria-hidden="true"
        >
          <path
            d="M35 115 L75 33 L115 115 L97 115 L75 69 L53 115 Z"
            fill="#18181B"
            stroke="#18181B"
            strokeWidth="1.5"
            strokeLinejoin="round"
            className="origin-center animate-[logo-reveal_0.9s_ease-out_forwards] motion-reduce:animate-none"
          />
          <circle
            cx="75"
            cy="103"
            r="10"
            fill="#3B5B78"
            className="origin-center animate-[core-appear_0.5s_ease-out_0.5s_both,core-pulse_2s_ease-in-out_1s_infinite] motion-reduce:animate-none"
          />
        </svg>
        <span className="font-mono text-[10px] tracking-[0.22em] text-[#71717A] uppercase">
          ANWAR.DEV
        </span>
      </div>
    </main>
  )
}
