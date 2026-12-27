import { useEffect, useState } from 'react';
import './App.css';

const range = (count) => Array.from({ length: count }, (_, i) => String(i + 1).padStart(2, '0'));

const celticsPhotos = [
  ...range(12).map((n) => `lep${n}.jpg`),
  ...range(12).map((n) => `irish${n}.jpg`),
  ...range(11).map((n) => `bball${n}.jpg`),
];

// Shuffle once per page load so the collage is a little different every visit.
const shuffle = (photos) =>
  [...photos, ...photos, ...photos]
    .map((src) => ({ src, sort: Math.random(), tilt: Math.random() * 14 - 7 }))
    .sort((a, b) => a.sort - b.sort);

const celticsCollage = shuffle(celticsPhotos);

function Collage({ photos }) {
  return (
    <div className="collage" aria-hidden="true">
      {photos.map(({ src, tilt }, i) => (
        <img
          key={i}
          src={`${process.env.PUBLIC_URL}/collage/${src}`}
          alt=""
          style={{ transform: `rotate(${tilt}deg)` }}
        />
      ))}
    </div>
  );
}

function Home() {
  return (
    <div className="App">
      <main className="title">
        <nav className="buttons">
          <a className="bubble-button" href="#/celtics">mom</a>
          <a className="bubble-button" href="#/celtics">dad</a>
        </nav>
      </main>
    </div>
  );
}

// The wheel is rigged: every spin lands on the celtics ticket.
const prizes = ['celtics ticket', 'socks', 'a potato', 'homework', 'a hug', 'nothing', 'a rock', 'chores'];
const WINNER = 0;
const SLICE = 360 / prizes.length;
const SLICE_COLORS = ['#2ecc40', '#ffffff', '#138a36', '#f4c430'];
const LABEL_COLORS = ['#0b4d1f', '#0b4d1f', '#ffffff', '#0b4d1f'];

const polar = (deg, r) => {
  const rad = (deg * Math.PI) / 180;
  return [r * Math.sin(rad), -r * Math.cos(rad)];
};

function slicePath(i, r) {
  const [x0, y0] = polar(i * SLICE, r);
  const [x1, y1] = polar((i + 1) * SLICE, r);
  return `M0 0 L${x0} ${y0} A${r} ${r} 0 0 1 ${x1} ${y1} Z`;
}

// The winning slice stays blank until the first spin starts.
function PrizeWheel({ onSpinStart, onWin }) {
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [revealed, setRevealed] = useState(false);

  const spin = () => {
    if (spinning) return;
    // Rotation that puts the winning slice under the pointer at the top,
    // nudged a little within the slice so it doesn't look too perfect.
    const jitter = (Math.random() - 0.5) * SLICE * 0.6;
    const target = 360 - (WINNER * SLICE + SLICE / 2) + jitter;
    const current = ((rotation % 360) + 360) % 360;
    const extra = (((target - current) % 360) + 360) % 360;
    setRotation(rotation + 360 * 6 + extra);
    setSpinning(true);
    setRevealed(true);
    onSpinStart();
  };

  const finish = () => {
    setSpinning(false);
    onWin(prizes[WINNER]);
  };

  return (
    <div className="wheel-wrap">
      <div className="wheel-pointer" aria-hidden="true" />
      <button
        type="button"
        className="wheel"
        onClick={spin}
        disabled={spinning}
        aria-label="spin the prize wheel"
      >
        <svg
          viewBox="-100 -100 200 200"
          style={{ transform: `rotate(${rotation}deg)` }}
          onTransitionEnd={finish}
        >
          {prizes.map((prize, i) => (
            <g key={prize}>
              <path
                d={slicePath(i, 96)}
                fill={SLICE_COLORS[i % SLICE_COLORS.length]}
                stroke="#0b4d1f"
                strokeWidth="1.5"
              />
              <g transform={`rotate(${i * SLICE + SLICE / 2})`}>
                <text
                  transform="rotate(-90)"
                  x="56"
                  y="0"
                  fill={i === WINNER ? '#fff' : LABEL_COLORS[i % LABEL_COLORS.length]}
                  className={i === WINNER ? 'wheel-label winner' : 'wheel-label'}
                >
                  {i === WINNER && !revealed ? '' : prize}
                </text>
              </g>
            </g>
          ))}
          <circle r="12" fill="#fff" stroke="#0b4d1f" strokeWidth="3" />
          <text className="wheel-hub" y="1">☘</text>
        </svg>
      </button>
    </div>
  );
}

function Celtics() {
  const [won, setWon] = useState(null);

  // The collage only shows once the wheel has stopped on a prize.
  return (
    <div className="App">
      {won && <Collage photos={celticsCollage} />}

      <main className="title celtics">
        <h1 className={won ? 'won' : 'prompt'}>{won ?? 'click to spin the wheel'}</h1>
        <PrizeWheel onSpinStart={() => setWon(null)} onWin={setWon} />
      </main>
    </div>
  );
}

function useHash() {
  const [hash, setHash] = useState(window.location.hash);

  useEffect(() => {
    const onChange = () => setHash(window.location.hash);
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  return hash;
}

function App() {
  const hash = useHash();
  return hash === '#/celtics' ? <Celtics /> : <Home />;
}

export default App;
