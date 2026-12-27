import { useEffect, useState } from 'react';
import './App.css';

const range = (count) => Array.from({ length: count }, (_, i) => String(i + 1).padStart(2, '0'));

const celticsPhotos = [
  ...range(12).map((n) => `lep${n}.jpg`),
  ...range(12).map((n) => `irish${n}.jpg`),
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

function Celtics() {
  return (
    <div className="App">
      <Collage photos={celticsCollage} />

      <main className="title celtics">
        <h1>celtics ticket</h1>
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
