import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { CartContext } from '../context/CartContext'
import CartItem from './CartItem'

function Cart() {
  const {
    cart,
    removeItem,
    clearCart,
    totalPrice
  } = useContext(CartContext)

  if (cart.length === 0) {
    return (
      <div>
        <h2>El carrito está vacío</h2>
        <Link to="/">Volver al catálogo</Link>
      </div>
    )
  }

  return (
    <section>
      <h1>Carrito de compras</h1>

      {cart.map(item => (
        <CartItem
          key={item.id}
          item={item}
          removeItem={removeItem}
        />
      ))}

      <h2>Total: ${totalPrice}</h2>

      <button onClick={clearCart}>
        Vaciar carrito
      </button>

      <Link to="/checkout">
        Finalizar compra
      </Link>
    </section>
  )
}

export default Cart