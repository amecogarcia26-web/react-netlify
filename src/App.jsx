import "bootstrap/dist/css/bootstrap.css";
import ApiRender from "./apiRender/ApiRender"; 
import "./App.css"

function App() {


  return (
    <>
     
      <div className="container">
        <h1>React en Netlify con Github</h1>
        <h2>Contenido añadido</h2>

        <h3>Tercer párrafo</h3>
        <ApiRender></ApiRender>

          
      </div>        
    </>
  )
}

export default App
