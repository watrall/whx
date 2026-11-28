import labsLogo from '../assets/wunderkammer-labs-logo.svg';

/** The Wunderkammer Labs wordmark, linked to the studio site. */
export function LabsBrand({ className = 'h-[18.4px]' }: { className?: string }) {
  return (
    <a
      href="https://wunderkammer.dev/"
      target="_blank"
      rel="noreferrer"
      className="focus-ring inline-block rounded opacity-90 transition hover:opacity-100"
    >
      <img
        src={labsLogo}
        width={1024}
        height={82}
        alt="Wunderkammer Labs"
        loading="lazy"
        decoding="async"
        className={`w-auto ${className}`}
      />
    </a>
  );
}
