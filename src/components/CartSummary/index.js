// Write your code here
import CartContext from '../../context/CartContext'
import './index.css'

const CartSummary = () => (
  <CartContext.Consumer>
    {value => {
      const {cartList, removeAllCartItems} = value

      const totalAmount = cartList.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0,
      )

      const itemsCount = cartList.length

      return (
        <div className="cart-summary-container">
          <h1>Order Total</h1>
          <h1>Rs {totalAmount}/-</h1>

          <p>{itemsCount} Items in cart</p>

          <button type="button" className="checkout-button">
            Checkout
          </button>

          <button
            type="button"
            className="remove-all-button"
            onClick={removeAllCartItems}
          >
            Remove All
          </button>
        </div>
      )
    }}
  </CartContext.Consumer>
)

export default CartSummary
