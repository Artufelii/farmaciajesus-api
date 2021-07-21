import React from 'react'
import { makeStyles } from '@material-ui/core/styles'
import Pagination from '@material-ui/lab/Pagination'

import './Paginacion.css'

const useStyles = makeStyles((theme) => ({
  root: {
    '& > *': {
      marginTop: theme.spacing(2),
    },
  },
})) 

const Paginacion = ({page, handleChange, count}) => {
  const classes = useStyles()
  return (
    <>
      <select id="" name="">
        <option value="">Ordenar A-B</option>
      </select>
      <div className={classes.root}>
        <Pagination count={count} page={page} onChange={handleChange}/>
      </div>
    </>
 ) 
}

export default Paginacion
