import React from 'react'
import './App.css'

function App() {
  return (
    <>
      {/* navvar */}
      <nav>
        <h1>QUOTE</h1>
      </nav>

      {/* hero */}
      <section className="hero">
        <table className="tableStyle">
          <thead>
            <tr>
              <th className="cellStyle">Fecha y hora</th>
              <th className="cellStyle">Cliente</th>
              <th className="cellStyle">Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="cellStyle"></td>
            </tr>
          </tbody>
          <tfoot>
            Citas pendientes:
          </tfoot>
        </table>
      </section>
      
      {/* footer */}
      <footer>
        
      </footer>
    </>
  )
}

export default App
