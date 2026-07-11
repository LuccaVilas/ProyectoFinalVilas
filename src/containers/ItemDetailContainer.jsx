import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { doc, getDoc } from 'firebase/firestore'
import { db } from '../firebase/firebaseConfig'
import ItemDetail from '../components/ItemDetail'

function ItemDetailContainer() {
  const [item, setItem] = useState(null)
  const [loading, setLoading] = useState(true)
  const { itemId } = useParams()

  useEffect(() => {
    const productRef = doc(db, 'products', itemId)

    getDoc(productRef)
      .then((snapshot) => {
        if (snapshot.exists()) {
          setItem({
            id: snapshot.id,
            ...snapshot.data()
          })
        } else {
          setItem(null)
        }
      })
      .catch((error) => {
        console.error(error)
        setItem(null)
      })
      .finally(() => {
        setLoading(false)
      })
  }, [itemId])

  if (loading) {
    return <p>Cargando producto...</p>
  }

  if (!item) {
    return <p>Producto no encontrado</p>
  }

  return <ItemDetail product={item} />
}

export default ItemDetailContainer