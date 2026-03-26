import {Component} from 'react'
import {Switch, Route, Redirect} from 'react-router-dom'
import Cookies from 'js-cookie'

import Home from './components/Home'
import LoginForm from './components/LoginForm'
import Products from './components/Products'
import Cart from './components/Cart'
import ProductItemDetails from './components/ProductItemDetails'
import NotFound from './components/NotFound'

import CartContext from './context/CartContext'

/* ---------- PROTECTED ROUTE ---------- */
const ProtectedRoute = props => {
  const token = Cookies.get('jwt_token')

  if (token === undefined) {
    return <Redirect to="/login" />
  }

  return <Route {...props} />
}

/* ---------- APP COMPONENT ---------- */
class App extends Component {
  state = {
    cartList: [],
  }

  /* ---------- ADD CART ---------- */
  addCartItem = product => {
    this.setState(prevState => {
      const existingItem = prevState.cartList.find(
        item => item.id === product.id,
      )

      if (existingItem) {
        return {
          cartList: prevState.cartList.map(item =>
            item.id === product.id
              ? {...item, quantity: item.quantity + product.quantity}
              : item,
          ),
        }
      }

      return {
        cartList: [...prevState.cartList, product],
      }
    })
  }

  /* ---------- REMOVE ITEM ---------- */
  removeCartItem = id => {
    this.setState(prevState => ({
      cartList: prevState.cartList.filter(item => item.id !== id),
    }))
  }

  /* ---------- REMOVE ALL ---------- */
  removeAllCartItems = () => {
    this.setState({cartList: []})
  }

  /* ---------- INCREMENT ---------- */
  incrementCartItemQuantity = id => {
    this.setState(prevState => ({
      cartList: prevState.cartList.map(item =>
        item.id === id
          ? {...item, quantity: item.quantity + 1}
          : item,
      ),
    }))
  }

  /* ---------- DECREMENT ---------- */
  decrementCartItemQuantity = id => {
    this.setState(prevState => ({
      cartList: prevState.cartList
        .map(item =>
          item.id === id
            ? {...item, quantity: item.quantity - 1}
            : item,
        )
        .filter(item => item.quantity > 0),
    }))
  }

  render() {
    const {cartList} = this.state

    return (
      <CartContext.Provider
        value={{
          cartList,
          addCartItem: this.addCartItem,
          removeCartItem: this.removeCartItem,
          removeAllCartItems: this.removeAllCartItems,
          incrementCartItemQuantity: this.incrementCartItemQuantity,
          decrementCartItemQuantity: this.decrementCartItemQuantity,
        }}
      >
        <Switch>
          {/* LOGIN ROUTE */}
          <Route exact path="/login" component={LoginForm} />

          {/* HOME */}
          <ProtectedRoute exact path="/" component={Home} />

          {/* PRODUCTS */}
          <ProtectedRoute exact path="/products" component={Products} />

          {/* PRODUCT DETAILS */}
          <ProtectedRoute
            exact
            path="/products/:id"
            component={ProductItemDetails}
          />

          {/* CART */}
          <ProtectedRoute exact path="/cart" component={Cart} />

          {/* NOT FOUND */}
          <Route component={NotFound} />
        </Switch>
      </CartContext.Provider>
    )
  }
}

export default App
