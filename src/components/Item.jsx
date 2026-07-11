import { Link } from 'react-router-dom'

function Item({ product }) {
  return (
    <article className="card">
      <img src={product.img} alt={product.name} />
      <h3>{product.name}</h3>
      <p>${product.price}</p>
      <Link to={`/item/${product.id}`}>Ver detalle</Link>
    </article>
  )
}

export default Item