import './App.css';

const chewers = ['02', '03', '05', '06', '07', '08', '09', '14', '18', '19', '20', '22', '23', '25', '26', '27'];
const dogs = ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'];

const photos = [
  ...chewers.map((n) => `chew${n}.jpg`),
  ...dogs.map((n) => `dog${n}.jpg`),
];

// Shuffle once per page load so the collage is a little different every visit.
const shuffled = [...photos, ...photos, ...photos]
  .map((src) => ({ src, sort: Math.random(), tilt: Math.random() * 14 - 7 }))
  .sort((a, b) => a.sort - b.sort);

function App() {
  return (
    <div className="App">
      <div className="collage" aria-hidden="true">
        {shuffled.map(({ src, tilt }, i) => (
          <img
            key={i}
            src={`${process.env.PUBLIC_URL}/collage/${src}`}
            alt=""
            style={{ transform: `rotate(${tilt}deg)` }}
          />
        ))}
      </div>

      <main className="title">
        <h1>chewie</h1>
      </main>
    </div>
  );
}

export default App;
