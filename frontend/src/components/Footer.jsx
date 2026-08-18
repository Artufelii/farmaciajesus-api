import { Link } from 'react-router-dom'
import logo from '../assets/logo_negativo.png'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <img src={logo} alt="Farmacia Jesús" className="footer__logo" />
        <div className="footer__info">
          <p>Farmacia Jesús &copy; {new Date().getFullYear()}</p>
          <p>Su salud es nuestra prioridad</p>
        </div>
        <div className="footer__links">
          <Link to="/catalogo">Catálogo</Link>
          <Link to="/cotizacion">Cotización</Link>
        </div>
      </div>
    </footer>
  )
}
