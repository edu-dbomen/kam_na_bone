import { useRef } from 'react';

const SNAP = 0.03; // how close to a label the dot snaps to it, as a share of the slider's length

// A slider from 0 to `max` with labels under it. A click on a label moves the slider there.
// Each label is centred under the dot's position for that value.
export default function RangeSlider({ id, max, step, stops, value, text, onChange }) {
  const usingKeys = useRef(false); // arrow keys don't snap, or they could never leave a label

  function input(e) {
    const position = Number(e.target.value);
    const stop = !usingKeys.current && stops.find(s => Math.abs(s.at - position) <= SNAP * max);
    onChange(stop ? stop.at : position, usingKeys.current);
  }

  return (
    <div className="range-wrap">
      <input type="range" id={id} min="0" max={max} step={step} value={value} aria-valuetext={text}
        style={{ '--at': value / max }} onChange={input}
        onKeyDown={() => { usingKeys.current = true; }} onPointerDown={() => { usingKeys.current = false; }} />
      <div className="range-labels" aria-hidden="true">
        {stops.map(s => (
          <span key={s.label} style={{ '--at': s.at / max }} onClick={() => onChange(s.at)}>{s.label}</span>
        ))}
      </div>
    </div>
  );
}
