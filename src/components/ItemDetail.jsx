import { useContext, useState } from 'react'
import { Link } from 'react-router-dom'
import { CartContext } from '../context/CartContext'
import ItemCount from './ItemCount'

function ItemDetail({ product }) {
  const { addItem } = useContext(CartContext)
  const [added, setAdded] = useState(false)

  const handleAdd = (quantity) => {
    addItem(product, quantity)
    setAdded(true)
  }

  return (
    <div>
      <img src={product.img} alt={product.name} />

      <h2>{product.name}</h2>
      <p>{product.description}</p>
      <h3>${product.price}</h3>
      <p>Stock disponible: {product.stock}</p>

      {product.stock === 0 ? (
        <p>Producto sin stock</p>
      ) : added ? (
        <Link to="/cart">Ir al carrito</Link>
      ) : (
        <ItemCount stock={product.stock} onAdd={handleAdd} />
      )}
    </div>
  )
}

export default ItemDetail