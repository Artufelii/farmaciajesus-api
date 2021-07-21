import React from "react"
import { Link } from 'react-router-dom'

import './Header.css' 
import Logo from '../../Assets/Logo_Oficial-removebg-preview.png'
import Searcher from '../Searcher/Searcher'

const Header = ({ productos }) => {
  return(
    <nav className='header'>
      <div className="header__logo">
        <Link to="/">
          <img src={ Logo } alt="Farmacia Jesus" />
        </Link>
      </div>
      <Searcher productos={productos} placeholder="Que estas buscando?"/>
      <ul className='header__nav'>
        <li><Link to="/medicina">Medicina</Link></li>
        <li><Link to="/rebotica">Rebotica</Link></li>
        <li><Link to="/higiene">Higiene</Link></li>
      </ul>
    </nav>
  )
}

export default Header
