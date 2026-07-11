import { NavLink } from 'react-router-dom'
import CartWidget from './CartWidget'

function NavBar() {
  return (
    <nav>
      <h2>LV Store</h2>

      <div>
        <NavLink to="/">Inicio</NavLink> |{' '}
        <NavLink to="/category/motos">Motos</NavLink> |{' '}
        <NavLink to="/category/cascos">Cascos</NavLink> |{' '}
        <NavLink to="/category/accesorios">Accesorios</NavLink>
      </div>

      <CartWidget />
    </nav>
  )
}

export default NavBar