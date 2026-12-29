// "Oddaj mnenje" form in a native <dialog>, which handles focus, Escape and the backdrop for us.
import { useEffect, useRef, useState } from 'react';
import { Icon, StarPicker } from './ui.jsx';

const CAPTIONS = ['', 'Šibko', 'Zadovoljivo', 'Dobro', 'Zelo dobro', 'Odlično'];

export default function ReviewDialog({ restaurant, onSubmit, onClose }) {
  const dialog = useRef(null);
  const [rating, setRating] = useState(4);
  const [name, setName] = useState('');
  const [text, setText] = useState('');

  useEffect(() => {
    if (!dialog.current.open) dialog.current.showModal();
  }, []);

  function submit(event) {
    event.preventDefault();
    onSubmit({ name: name.trim(), rating, text: text.trim(), when: 'danes' });
  }

  return (
    <dialog ref={dialog} className="modal" aria-labelledby="modal-title" onClose={onClose}
      // A click on the dialog element itself (not its content) is a click on the backdrop.
      onClick={e => e.target === dialog.current && dialog.current.close()}>
      <div className="modal-body">
        <div className="sheet-handle" aria-hidden="true" />
        <header className="modal-header">
          <div>
            <h1 id="modal-title">Oddaj mnenje</h1>
            <p className="meta">{restaurant.name} - danes</p>
          </div>
          <button className="icon-btn" aria-label="Zapri" onClick={() => dialog.current.close()}><Icon name="close" /></button>
        </header>
        <form className="review-form" onSubmit={submit}>
          <StarPicker value={rating} onChange={setRating} label="Tvoja ocena" />
          <p className="rating-caption">{CAPTIONS[rating]}</p>
          <input className="field" aria-label="Tvoje ime" placeholder="Tvoje ime" autoComplete="given-name"
            maxLength={60} required pattern=".*\S.*" title="Vpiši svoje ime."
            value={name} onChange={e => setName(e.target.value)} />
          <div className="textarea-wrap">
            <textarea className="field" aria-label="Mnenje (neobvezno)" placeholder="Napiši par besed (neobvezno)"
              maxLength={280} value={text} onChange={e => setText(e.target.value)} />
            <span className="counter">{text.length} / 280</span>
          </div>
          <button className="btn primary submit" type="submit">Oddaj mnenje</button>
        </form>
      </div>
    </dialog>
  );
}
