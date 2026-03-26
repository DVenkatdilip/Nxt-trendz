import {BsPlusSquare, BsDashSquare} from 'react-icons/bs'
import {AiFillCloseCircle} from 'react-icons/ai'
import CartContext from '../../context/CartContext'
import './index.css'

const CartItem = props => (
  <CartContext.Consumer>
    {value => {
      const {
        incrementCartItemQuantity,
        decrementCartItemQuantity,
        removeCartItem,
      } = value

      const {cartItemDetails} = props
      const {id, title, brand, quantity, price, imageUrl} = cartItemDetails

      const onIncrement = () => incrementCartItemQuantity(id)
      const onDecrement = () => decrementCartItemQuantity(id)
      const onRemove = () => removeCartItem(id)

      return (
        <li className="cart-item">
          <img src={imageUrl} alt={title} className="cart-product-image" />

          <div className="cart-item-details-container">
            <div>
              <p className="cart-product-title">{title}</p>
              <p className="cart-product-brand">by {brand}</p>
            </div>

            <div className="cart-quantity-container">
              <button
                type="button"
                data-testid="minus"
                className="quantity-controller-button"
                onClick={onDecrement}
              >
                <BsDashSquare />
              </button>

              <p className="cart-quantity">{quantity}</p>

              <button
                type="button"
                data-testid="plus"
                className="quantity-controller-button"
                onClick={onIncrement}
              >
                <BsPlusSquare />
              </button>
            </div>

            <div className="total-price-remove-container">
              <p className="cart-total-price">
                Rs {price * quantity}/-
              </p>

              <button
                type="button"
                className="remove-button"
                data-testid="remove"
                onClick={onRemove}
              >
                Remove
              </button>
            </div>
          </div>

          <button
            type="button"
            className="delete-button"
            data-testid="remove"
            onClick={onRemove}
          >
            <AiFillCloseCircle />
          </button>
        </li>
      )
    }}
  </CartContext.Consumer>
)

export default CartItem
