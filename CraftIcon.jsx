// React wrapper for Craft icons.
import { useRef } from 'react';
import './craft.css';
import './craft.js'; // sets window.Craft

// <CraftIcon name="bell" /> plays the bell sound and moves on click.
// <CraftIcon name="bell" silent /> is a plain icon (no button, no sound).
export function CraftIcon({ name, variant = 'outline', size = 24, label, silent = false, onClick, className = '' }) {
  const ref = useRef(null);
  const svg = { __html: window.Craft.svg(name, variant, { size }) };
  if (silent) return <span className={className} aria-hidden="true" style={{ display: 'inline-flex' }} dangerouslySetInnerHTML={svg} />;
  return (
    <button ref={ref} type="button" className={'craft-btn ' + className} aria-label={label || name} title={label || name}
      onClick={(e) => { window.Craft.play(name, ref.current); onClick?.(e); }}>
      <span className="craft-lvl" dangerouslySetInnerHTML={svg} />
    </button>
  );
}
