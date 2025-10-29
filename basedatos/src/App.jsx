import React, { useState } from 'react';
import axios from 'axios';


function App() {
  const [mes, setMes] = useState('');
  const [anno, setAnno] = useState('');
  const [datos, setDatos] = useState([]);


  const consultarComisiones = async () => {
    try {
      const response = await axios.get('http://localhost:3001/comisiones', {
        params: { mes, anno }
      });
      setDatos(response.data);
    } catch (error) {
      alert('Error al consultar comisiones');
      console.error(error);
    }
  };


  return (
    <div style={{ padding: '2rem' }}>
      <h2>Consulta de Comisiones</h2>
      <input
        type="text"
        placeholder="Mes (ej: 10)"
        value={mes}
        onChange={(e) => setMes(e.target.value)}
      />
      <input
        type="text"
        placeholder="Año (ej: 2025)"
        value={anno}
        onChange={(e) => setAnno(e.target.value)}
        style={{ marginLeft: '1rem' }}
      />
      <button onClick={consultarComisiones} style={{ marginLeft: '1rem' }}>
        Consultar
      </button>


      <table border="1" style={{ marginTop: '2rem', width: '100%' }}>
        <thead>
          <tr>
            <th>RUN Auditor</th>
            <th>Nombre Auditor</th>
            <th>Total Comisión</th>
          </tr>
        </thead>
        <tbody>
          {datos.map((fila, index) => (
            <tr key={index}>
              <td>{fila.RUN_AUDITOR}</td>
              <td>{fila.NOMBRE_AUDITOR}</td>
              <td>{fila.TOTAL_COMISION_AUDIT}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}


export default App;