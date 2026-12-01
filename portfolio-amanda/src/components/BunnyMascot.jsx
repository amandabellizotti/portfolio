import coelhoImg from '../assets/coelho.png';

export function BunnyMascot({ variant = 'float', className = '' }) {
  const isHop = variant === 'hop';
  const motionClass =
    variant === 'hop'
      ? 'animate-bunny-hop'
      : variant === 'drift'
        ? 'animate-bunny-drift'
        : 'animate-bunny-float';

  return (
    <div
      className={`inline-flex flex-col items-center select-none ${className}`}
      aria-hidden="true"
    >
      <img
        src={coelhoImg}
        alt=""
        className={`w-full h-auto object-contain mix-blend-multiply ${motionClass}`}
      />

      {isHop && (
        <span className="mt-1 block h-2 w-16 rounded-full bg-sky-pastel animate-bunny-shadow" />
      )}
    </div>
  );
}
