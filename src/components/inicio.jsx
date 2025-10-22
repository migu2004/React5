import React from 'react'
import { useState } from 'react'

export default function inicio() {

    const [nombre,setnombre ]=useState("camilo")
    const [nombreM,setNombrem]=useState("")

   
 
    let datos=()=>{    

     setNombrem(nombre)

    }


  return (
    
<>


   
<input type="text" onChange={(e)=>{setnombre(e.target.value)}}    value={nombre}/>
<input type="button" className='btn btn-primary' onClick={datos} value="Agregar" />

<h4>{nombreM}</h4>

  

</>



    
  )
}



