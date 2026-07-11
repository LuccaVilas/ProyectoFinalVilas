import { useState } from 'react'

function CheckoutForm({ onConfirm }) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()

    const userData = {
      name,
      phone,
      email
    }

    onConfirm(userData)
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Datos del comprador</h2>

      <input
        type="text"
        placeholder="Nombre completo"
        value={name}
        onChange={(event) => setName(event.target.value)}
        required
      />

      <input
        type="tel"
        placeholder="Teléfono"
        value={phone}
        onChange={(event) => setPhone(event.target.value)}
        required
      />

      <input
        type="email"
        placeholder="Correo electrónico"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        required
      />

      <button type="submit">
        Confirmar compra
      </button>
    </form>
  )
}

export default CheckoutForm