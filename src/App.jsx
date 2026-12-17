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

function Saludo({ nombre, edad }) {
  return <h1>Hola {nombre}, tienes {edad} años</h1>;
}

function App() {
  return (
    <div>
      <Saludo nombre="María" edad={30}/>;
      <Saludo nombre="Carlos" edad={20}/>;
      <Saludo nombre="Ana" edad={40}/>;
    </div>
  )
}

function Show() {
  const [visible, setVisible] = useState(true);

  return (
    <div>
      <button id='show' onClick={() => setVisible(true)}>
        Mostrar
      </button>
      <button id='unshow' onClick={() => setVisible(false)}>
        Ocultar
      </button>
      {visible && <p id='parrafo'>Texto de prueba</p>}
    </div>
  )
}

export default Show;