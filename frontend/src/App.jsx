import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useEffect } from 'react'
import axios from 'axios'
function App() {
  const [joke, jokecount] = useState([])

useEffect(()=>{
  // axios.get('http://localhost:3500/first')
  axios.get('/api/first')
  .then(response => {
    console.log(response.data);
    jokecount(response.data);
  })
  .catch(error => {
    console.error('Error fetching jokes:', error);
  });
}, []);

  return (
    <div>
      <h1>Sahil The Goat</h1>
      <ol>
        {joke.map(j => (
          <li key={j.id}>
            <h2>{j.title}</h2>
            <p>{j.content}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}



export default App
