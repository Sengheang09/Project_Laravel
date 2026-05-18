import { useCart } from '../context/CartContext'

export default function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart()

  return (
    <tr>
      <td>
        <div className="d-flex align-items-center">
          <img
            src={item.image_url}
            alt={item.name}
            className="rounded-3 me-3"
            style={{
              width: '60px',
              height: '60px',
              objectFit: 'contain',
            }}
          />
          <h6 className="mb-0 fw-bold">{item.name}</h6>
        </div>
      </td>

      <td className="fw-bold">${item.price}</td>

      <td>
        <div className="input-group input-group-sm" style={{ width: '100px' }}>
          <button
            className="btn btn-outline-secondary"
            onClick={() => updateQuantity(item.id, item.quantity - 1)}
          >
            -
          </button>

          <input
            type="text"
            className="form-control text-center"
            value={item.quantity}
            readOnly
          />

          <button
            className="btn btn-outline-secondary"
            onClick={() => updateQuantity(item.id, item.quantity + 1)}
          >
            +
          </button>
        </div>
      </td>

      <td className="fw-bold text-primary">
        ${item.price * item.quantity}
      </td>

      <td>
        <button
          className="btn btn-link text-danger p-0"
          onClick={() => removeFromCart(item.id)}
        >
          <i className="bi bi-trash"></i>
        </button>
      </td>
    </tr>
  )
}