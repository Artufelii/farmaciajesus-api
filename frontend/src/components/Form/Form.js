import React, { useState } from "react"

import './Form.css'

const Form = () => {

  const [ capturador, setCapturador ] = useState('')
  const [ files, setFiles ] = useState([]);

  const handleSelect = ({ target }) => 
    (target.value !== '') ? setCapturador(target.value) : setCapturador('')

  const handleFiles = ({ target }) => setFiles(target.files)
  

  return(
    <form className="form">
      <h3>¡Cotiza tu receta en linea!</h3>
      <h5>Nombre:</h5>
      <input type="text" />
      <h5>Correo:</h5>
      <input type="mail" />
      <h5>Teléfono:</h5>
      <input type="text" />
      <div className="form__selected">
        <input type="radio" name="receta" value="texto" onChange={ handleSelect } /> Capturar Receta
        <input type="radio" name="receta" value="imagen" onChange={ handleSelect }/> Subir imagen
      </div>
      {(capturador === 'texto') && 
        <div className="form__text">
          <h5>Captura tu receta:</h5>
          <textarea></textarea>
        </div>}
      {(capturador === 'imagen') && 
        <div className="form__files">
          <span className="fake-btn">Choose files</span>
          <span className="file-msg">
            {files.length === 1 ? files[0].name : 
              files.length > 1 ? 
              files.length + ' Archivos Seleccionados' : 
              'or drag and drop files here'
            }
          </span>
          <input 
            className="file-input" 
            type="file" 
            multiple
            onChange={ handleFiles }
          />
        </div>}
      <button className="submit" type="submit">Enviar</button>
    </form>
  )
}

export default Form
