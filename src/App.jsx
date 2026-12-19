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
  const [clientes, setClientes] = useState([
    {id: 1, nombre: "María"},
    {id: 2, nombre: "Carlos"},
    {id: 3, nombre: "Ana"}
  ])

  return (
    <div>
      <Contador/>;
      <Saludo nombre="María" edad={30}/>;
      <Saludo nombre="Carlos" edad={20}/>;
      <Saludo nombre="Ana" edad={40}/>;
      <ul>
        {clientes.map((cliente) => (
          <li key={cliente.id}>
            {cliente.nombre}
            <button onClick={() => setClientes(clientes.filter(c => c.id !== cliente.id))}>
              Borrar
            </button>
          </li>
          
        ))}
      </ul>
    </div>
  )
}

function Show() {
  const [visible, setVisible] = useState(true);

  return (
    <div>
      <App/>
      <ContadorLimite/>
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


function ContadorLimite() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <button id='btn-sumar' onClick={() => setCount(c => c + 1)} disabled={count === 10}>
        Sumar
      </button>
      <button id='btn-restar' onClick={() => setCount(c => c - 1)} disabled={count === 0}>
        Restar
      </button>
      <p id='result'>{count}</p>
      <TarjetaCliente nombre="María Garcia" email="maria@gmail.com" activo={true}/>
      <TarjetaCliente nombre="Carlos Perez" email="perez@gmail.com" activo={false}/>
    </div>
  )
}

function TarjetaCliente({ nombre, email, activo }) {
  return (
    <div>
      <h3>{nombre}</h3>
      <p>{email}</p>
      <p style={{ color: activo ? "green" : "red" }}>
        {activo ? "Activo" : "Inactivo" }
      </p>
    </div>
  )
}



export default Show;