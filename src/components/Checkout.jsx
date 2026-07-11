import { useContext, useState } from 'react'
import { Link } from 'react-router-dom'
import { addDoc, collection, serverTimestamp } from 'firebase/firestore'
import { CartContext } from '../context/CartContext'
import { db } from '../firebase/firebaseConfig'
import CheckoutForm from './CheckoutForm'

function Checkout() {
  const { cart, totalPrice, clearCart } = useContext(CartContext)
  const [orderId, setOrderId] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const createOrder = async (userData) => {
    setLoading(true)
    setError(null)

    const order = {
      buyer: userData,
      items: cart.map((item) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity
      })),
      total: totalPrice,
      date: serverTimestamp()
    }

    try {
      const ordersRef = collection(db, 'orders')
      const orderCreated = await addDoc(ordersRef, order)

      setOrderId(orderCreated.id)
      clearCart()
    } catch (error) {
      console.error(error)
      setError('No se pudo generar la compra. Intentá nuevamente.')
    } finally {
      setLoading(false)
    }
  }

  if (orderId) {
    return (
      <section>
        <h1>Compra realizada</h1>
        <p>Tu número de orden es:</p>
        <strong>{orderId}</strong>
        <br />
        <Link to="/">Volver al catálogo</Link>
      </section>
    )
  }

  if (cart.length === 0) {
    return (
      <section>
        <h2>No hay productos para comprar</h2>
        <Link to="/">Volver al catálogo</Link>
      </section>
    )
  }

  return (
    <section>
      <h1>Finalizar compra</h1>
      <p>Total a pagar: ${totalPrice}</p>

      {loading ? (
        <p>Generando compra...</p>
      ) : (
        <CheckoutForm onConfirm={createOrder} />
      )}

      {error && <p>{error}</p>}
    </section>
  )
}

export default Checkout