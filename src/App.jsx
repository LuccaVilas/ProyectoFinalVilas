import { Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar'
import Cart from './components/Cart'
import Checkout from './components/Checkout'
import ItemListContainer from './containers/ItemListContainer'
import ItemDetailContainer from './containers/ItemDetailContainer'
import NotFound from './components/NotFound'

function App() {
  return (
    <>
      <NavBar />

      <Routes>
        <Route
          path="/"
          element={<ItemListContainer greeting="Bienvenido a LV Store" />}
        />

        <Route
          path="/category/:categoryId"
          element={<ItemListContainer greeting="Productos por categoría" />}
        />

        <Route
          path="/item/:itemId"
          element={<ItemDetailContainer />}
        />

        <Route
          path="/cart"
          element={<Cart />}
        />

        <Route
          path="/checkout"
          element={<Checkout />}
        />

        <Route
          path="*"
          element={<NotFound />}
        />
      </Routes>
    </>
  )
}

export default App