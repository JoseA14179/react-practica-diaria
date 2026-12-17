import { useState } from 'react';

function Contador() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <button id='btn-sumar' onClick={() => setCount(c => c + 1)}>
        Sumar
      </button>
      <button id='btn-restar' onClick={() => setCount(c => c - 1)}>
        Restar
      </button>
      <button id='btn-reset' onClick={() => setCount(0)}>
        Reset
      </button>
      <p id='resultado'>
        {count}
      </p>
    </div>
  )
}

export default Contador;