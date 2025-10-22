import { useState } from 'react'
import Inicio from './components/inicio'
import './App.css'

function App() {
  // const [count, setCount] = useState(0)

  const [tarea,settarea]=useState("");
  const [respon,setresponsa] =useState("");  
  const [fecha,setfecha] =useState();   
  const [datos,setdatos]=useState([]);


//     fetch("http://127.0.0.1:8000/api/german", {
//   method: "POST",
//   headers: {
//     "Content-Type": "application/json"
//   },
//   body: JSON.stringify({
//     code: "0001",
//     mensaje: "Prueba desde fetch POST"
//   })
// }).then(res=>res.json())
// .then(resp=>console.log(resp))


let  eliminar=(id)=>{


  fetch(`http://127.0.0.1:8000/api/borrarT/${id}`)
  .then(res=>res.json())
  .then(r=>

  {

    if(r.estado=="ok"){
      AgregarDatos()
    }else{

      alert(r.resp)
    }
  }
  )



}

  let AgregarDatos=()=>{
    // let id=prompt("ingrese el id ")

////// PROMESA

///http://localhost/Api5/public/api/tareas   opcion 2 sin server
    fetch(`http://127.0.0.1:8000/api/tareas`)
    .then(res=> res.json() )
    .then(resultado=>
      {

        setdatos(resultado)


      } 




    )







      // let dat={"nombre":respon,"tarea":tarea,"fecha":fecha,"Estado":"Pendiente"}
      // setdatos([...datos,dat]) 

  }

   
  return (
    <>
    


<div className='container m-2'>

    <label className='col-md-3'>Nombre Tarea
        <input type="text" className='form-control' value={tarea} onChange={(e)=>{settarea(e.target.value)}} placeholder='Tarea A Realizar'  />

    </label>


    <label className='col-md-3'>Responsable
        <input type="text" value={respon}  onChange={(e)=>{setresponsa(e.target.value)}} className='form-control' placeholder='Quien Realiza'  />

    </label>

    <label className='col-md-3'>Fecha
        <input type="date" value={fecha} onChange={(e)=>{setfecha(e.target.value)}} className='form-control' placeholder='Fecha Realizar'  />

    </label>

     <label className=''>
        <input type="button" value="Agregar"   onClick={()=>{AgregarDatos()}}  className='btn btn-success'   />

    </label>


   {/* <label className=''>
        <input type="button" value="Eliminar"   onClick={()=>{eliminar()}}  className='btn btn-danger'   />

    </label> */}


</div>


<div>

<table className="table">
  <thead>
    <tr>
   <th scope="col">id</th>
      <th scope="col">Tarea</th>
      <th scope="col">Responsable</th>
      <th scope="col">Fecha</th>
      <th scope="col">Eliminar</th>
    </tr>
  </thead>
  <tbody>
    {

datos.map((v)=>{
 

    return  <tr key={v.id}>
        <td>{v.id}</td>
      <td>{v.NombreTarea}</td>
      <td>{v.Resposable}</td>
      {/* <td>{v.fecha}</td> */}
      <td>{v.estado}</td>
      <td><input type="button" value="Eliminar"   onClick={()=>{eliminar(v.id)}}  className='btn btn-danger'   /></td>

      
    </tr>
})

      
    }

   
    
  </tbody>
</table>


</div>





    </>
  )
}

export default App
