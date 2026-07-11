import { collection, addDoc } from 'firebase/firestore'
import { db } from './firebaseConfig'

const products = [
  {
    name: 'Yamaha YBR 125',
    price: 2500000,
    category: 'motos',
    img: 'https://placehold.co/300x200?text=Yamaha+YBR',
    stock: 4,
    description: 'Moto confiable, cómoda y rendidora.'
  },
  {
    name: 'Zanella RX 150',
    price: 2100000,
    category: 'motos',
    img: 'https://placehold.co/300x200?text=Zanella+RX',
    stock: 6,
    description: 'Moto simple, práctica y económica.'
  },
  {
    name: 'Casco Integral',
    price: 85000,
    category: 'cascos',
    img: 'https://placehold.co/300x200?text=Casco+Integral',
    stock: 10,
    description: 'Casco integral con visor transparente.'
  },
  {
    name: 'Casco Rebatible',
    price: 120000,
    category: 'cascos',
    img: 'https://placehold.co/300x200?text=Casco+Rebatible',
    stock: 7,
    description: 'Casco cómodo y práctico para ciudad.'
  },
  {
    name: 'Casco Cross',
    price: 95000,
    category: 'cascos',
    img: 'https://placehold.co/300x200?text=Casco+Cross',
    stock: 8,
    description: 'Casco deportivo estilo cross.'
  },
  {
    name: 'Guantes de Moto',
    price: 35000,
    category: 'accesorios',
    img: 'https://placehold.co/300x200?text=Guantes',
    stock: 12,
    description: 'Guantes cómodos para manejar.'
  },
  {
    name: 'Baúl Porta Casco',
    price: 110000,
    category: 'accesorios',
    img: 'https://placehold.co/300x200?text=Baul',
    stock: 5,
    description: 'Baúl trasero para guardar objetos.'
  },
  {
    name: 'Linga de Seguridad',
    price: 28000,
    category: 'accesorios',
    img: 'https://placehold.co/300x200?text=Linga',
    stock: 15,
    description: 'Linga reforzada para asegurar la moto.'
  }
]

export async function uploadProducts() {
  const productsRef = collection(db, 'products')

  for (const product of products) {
    await addDoc(productsRef, product)
  }

  console.log('Productos cargados correctamente')
}