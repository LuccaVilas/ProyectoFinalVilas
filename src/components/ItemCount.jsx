import { useState } from 'react'

function ItemCount({ stock, onAdd }) {
  const [count, setCount] = useState(1)

  const sumar = () => {
    if (count < stock) {
      setCount(count + 1)
    }
  }

  const restar = () => {
    if (count > 1) {
      setCount(count - 1)
    }
  }

  return (
    <div>
      <button onClick={restar}>-</button>

      <span> {count} </span>

      <button onClick={sumar}>+</button>

      <button onClick={() => onAdd(count)}>
        Agregar al carrito
      </button>
    </div>
  )
}

export default ItemCount