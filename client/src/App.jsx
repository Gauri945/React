import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>   
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more more...
//       </p>
//     </>
//   )
// }



function calculateAge(dobString) {
  if (!dobString) return null;
  const dob = new Date(dobString);
  const today = new Date();

  let age = today.getFullYear() - dob.getFullYear();
  const m = today.getMonth() - dob.getMonth();

  if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
    age--;
  }

  return age;
}

export default function App() {
  const [dob, setDob] = useState("");
  const age = calculateAge(dob);
  const eligible = age !== null && age >= 18;

  return (
    <div className="app">
      <h1>Age Validation (18+)</h1>

      <label>
        Date of Birth:
        <input
          type="date"
          value={dob}
          onChange={(e) => setDob(e.target.value)}
        />
      </label>

      {dob && (
        <div className="result">
          <p>Age: {age}</p>
          {eligible ? (
            <p className="eligible"> You are eligible</p>
          ) : (
            <p className="not-eligible"> You are not eligible</p>
          )}
        </div>
      )}

      <button disabled={!eligible}>Submit</button>
    </div>
  );
}




// export default App
