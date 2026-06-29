import { useState } from 'react'
import Lista from './components/Lista'
import PizzaDetalle from './components/PizzaDetalle'

const API_URL = "http://localhost:3000";

function App() {

  const [pizzaSeleccionadaId, setPizzaSeleccionadaId] = useState(null)

  return (
    <>

      <hr />

      {pizzaSeleccionadaId ? (
        <PizzaDetalle
          id={pizzaSeleccionadaId}
          onVolver={() => setPizzaSeleccionadaId(null)}
        />
      ) :
        <Lista onSeleccionar={setPizzaSeleccionadaId} />}
    </>
  )
}

export default App
