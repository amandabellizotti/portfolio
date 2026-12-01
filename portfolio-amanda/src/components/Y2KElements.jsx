export function Y2KSparkle({ className = 'w-5 h-5 text-jeans' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 1L14.6 9.4L23 12L14.6 14.6L12 23L9.4 14.6L1 12L9.4 9.4L12 1Z" />
    </svg>
  );
}

export function Y2KDiscBadge({ className = '', spinning = false }) {
  const discMotionClass = spinning
    ? 'animate-[spin_10s_linear_infinite] motion-reduce:animate-none'
    : 'animate-bunny-float';

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      aria-hidden="true"
    >
      {/* Floating Y2K sparkles around the disc */}
      <Y2KSparkle className="absolute -top-2 -left-2 h-5 w-5 text-y2k-pink animate-bunny-float" />
      <Y2KSparkle className="absolute -right-2 bottom-2 h-4 w-4 text-jeans animate-bunny-float [animation-delay:600ms]" />
      <Y2KSparkle className="absolute top-3 -right-3 h-3 w-3 text-sky-pastel animate-bunny-float [animation-delay:1100ms]" />

      {/* Minimalist Y2K CD / NewJeans-inspired sticker */}
      <svg
        viewBox="0 0 140 140"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`w-full h-auto ${discMotionClass}`}
      >
        {/* Outer disc */}
        <circle
          cx="70"
          cy="70"
          r="56"
          fill="#FFFFFF"
          stroke="#3B6998"
          strokeWidth="3"
        />
        {/* Pastel ring */}
        <circle
          cx="70"
          cy="70"
          r="44"
          fill="#A7C7E7"
          fillOpacity="0.28"
          stroke="#A7C7E7"
          strokeWidth="1.5"
          strokeDasharray="6 4"
        />
        {/* Inner reflection arcs */}
        <path
          d="M34 52C39 40 50 31 64 29"
          stroke="#3B6998"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M106 88C101 100 90 109 76 111"
          stroke="#FF85B3"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Center ring */}
        <circle
          cx="70"
          cy="70"
          r="19"
          fill="#F8FAFC"
          stroke="#3B6998"
          strokeWidth="2.5"
        />
        {/* Center spindle hole */}
        <circle
          cx="70"
          cy="70"
          r="7"
          fill="#FFFFFF"
          stroke="#3B6998"
          strokeWidth="2.5"
        />
        {/* Small Y2K star on disc */}
        <path
          d="M92 40L93.8 45.2L99 47L93.8 48.8L92 54L90.2 48.8L85 47L90.2 45.2L92 40Z"
          fill="#3B6998"
        />
      </svg>
    </div>
  );
}

export function MiniNewJeansBunny({ className = 'w-5 h-5 text-jeans' }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M11 13C9.5 7.5 8.5 3.5 11 2.8C13.5 2.1 14.5 6.8 14.8 11.8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17.2 11.8C17.5 6.8 18.5 2.1 21 2.8C23.5 3.5 22.5 7.5 21 13"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <ellipse
        cx="16"
        cy="20"
        rx="8.5"
        ry="7"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle cx="13" cy="19" r="1.1" fill="currentColor" />
      <circle cx="19" cy="19" r="1.1" fill="currentColor" />
      <path
        d="M14.8 22C15.5 22.8 16.5 22.8 17.2 22"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
