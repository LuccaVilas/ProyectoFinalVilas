function CartItem({ item, removeItem }) {
  const subtotal = item.price * item.quantity

  return (
    <article>
      <h3>{item.name}</h3>
      <p>Cantidad: {item.quantity}</p>
      <p>Precio unitario: ${item.price}</p>
      <p>Subtotal: ${subtotal}</p>

      <button onClick={() => removeItem(item.id)}>
        Eliminar
      </button>
    </article>
  )
}

export default CartItem