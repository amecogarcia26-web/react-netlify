import "bootstrap/dist/css/bootstrap.css";
import ApiRender from "./apiRender/ApiRender"; 
import "./App.css"

function App() {

const [datosApi,setDatosapi]=useState({});
 
useEffect(()=>{
  async function obtenerDatos(){
      const url="https://api-render-xbzs.onrender.com/api"
      const respuesta=await fetch(url);
      const datos=await respuesta.json();
      setDatosapi(datos);
  }

  obtenerDatos();

})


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
