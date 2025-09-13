import Saludo from './Saludo';
import { useState, useEffect } from 'react';

function App() {
  return (
    <div>
      <Saludo Nombre = "Angely"/>
      <Saludo Nombre = "Carlos"/>
      <Saludo Nombre = "Cristian"/>
    </div>
  );
}


function Champions({equipo, titulos}: {equipo: string, titulos: number}) {
  return (
    <p>{equipo} tiene {titulos} títulos</p>
  ) ;
}

function Ranking() {
  return (
    <div>
      <h2> Equipos con más Champions</h2>
      <Champions equipo="Real Madrid" titulos={15} />
      <Champions equipo="Milan" titulos={7} /> 
      <Champions equipo="Bayern Munchen" titulos={6} />
      <Champions equipo="Barcelona" titulos={5} />
      <Champions equipo="Ajax" titulos={4} />
      <Champions equipo="Manchester United" titulos={3} />
      <Champions equipo="Inter De Milan" titulos={3} />
      <Champions equipo="Chelsea" titulos={2} />
      <Champions equipo="Nottinham Forest" titulos={2} />
      <Champions equipo="Benfica" titulos={2} />
      <Champions equipo="Juventus" titulos={2} />
      <Champions equipo="Oporto" titulos={2} />
      <Champions equipo="Manchester City" titulos={1} />
      <Champions equipo="Borussia Dortmund" titulos={1} />
      <Champions equipo="Feyenoord" titulos={1} />
      <Champions equipo="Marsella" titulos={1} />
      <Champions equipo="Paris Saint-Germain" titulos={1} />
      <Champions equipo="Aston Villa" titulos={1} />
      <Champions equipo="Hamburgo" titulos={1} />
      <Champions equipo="Estrella Roja" titulos={1} />
      <Champions equipo="PSV Eindhoven" titulos={1} />
      <Champions equipo="Celtic" titulos={1} />
    </div>
  );

}

function Marcador() {
  const [contador1, setContador1] = useState(0);
  const [contador2, setContador2] = useState(0);

  return (
    <div>
      <h2>Equipo Local: {contador1}</h2> <h2>Equipo Visitante: {contador2}</h2>
      <button onClick={() => setContador1(contador1 + 1)}>Gol Local</button>
      <button onClick={() => setContador2(contador2 +1)}>Gol Visita</button>
    </div>
  );
}

function Lista() {
    const mostrarItem = (item: string) => {
        return alert("Selcionaste como favorito: " + item);
    };

    return (
        <div>
          <h2>Cual es tu favorito?</h2>
        <button onClick={() => mostrarItem("Sandia")}>Sandia</button>
        <button onClick={() => mostrarItem("Banano")}>Banano</button>
        <button onClick={() => mostrarItem("Manzana")}>Manzana</button>
        <button onClick={() => mostrarItem("Pera")}>Pera</button>
        </div>
    );
}

function Reloj() {
  const [hora, setHora] = useState(new Date().toLocaleTimeString());
  const [fecha, setFecha] = useState(new Date().toLocaleDateString());

  useEffect(() => {
    const intervalo = setInterval(() => {
      const ahora = new Date();
      setHora(ahora.toLocaleTimeString());
      setFecha(ahora.toLocaleDateString());
    }, 1000);

    return () => clearInterval(intervalo);
  }, []);

  return (
    <div>
      <p>Estamos a: </p>
      <p> Fecha: {fecha}</p>
      <p> Hora: {hora}</p>
    </div>
  );
}

export default App;
export {Ranking, Marcador,Lista, Reloj};