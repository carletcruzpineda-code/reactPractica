import React from 'react'

function FormUser() {

 const nombre = "Bienvenido Pepito"
  return (
    <div> FormUser

        <h1>{nombre}</h1>
        <div>
            <label htmlFor="">Nombre</label>
            <input type="text" />
            <label htmlFor="">Apellido</label>
            <input type="text" />
            <button>Enviar</button>
        </div>
    </div>
  )
}