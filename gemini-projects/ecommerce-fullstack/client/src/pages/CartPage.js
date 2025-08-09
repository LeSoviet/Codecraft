import { Link } from 'react-router-dom';

const CartPage = () => {
  // TAREA 15: Obtén los artículos del carrito desde el estado de Redux.
  // const cartItems = ...

  return (
    <div>
      <h1>Shopping Cart</h1>
      {/* TAREA 15: Muestra los artículos del carrito o un mensaje si está vacío */}
      {/* TAREA 16: Implementa la funcionalidad de cambiar cantidad y eliminar */}
      <p>El carrito está vacío. <Link to='/'>Go Back</Link></p>

      <div>
        <h2>Subtotal (0) items</h2>
        $0.00
        <button disabled={true}>Proceed To Checkout</button>
      </div>
    </div>
  );
};

export default CartPage;
