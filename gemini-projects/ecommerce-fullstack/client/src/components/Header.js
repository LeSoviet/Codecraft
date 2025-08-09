import { Link } from 'react-router-dom';

const Header = () => {
  // TAREA 14: Usa useSelector para obtener el estado del carrito.
  // const { cartItems } = useSelector((state) => state.cart);

  // TAREA 20: Usa useSelector para obtener la info del usuario.
  // const { userInfo } = useSelector((state) => state.auth);

  return (
    <header>
      <nav className='navbar'>
        <div className='container'>
          <Link to='/' className='navbar-brand'>ProShop</Link>
          <div>
            <Link to='/cart' className='nav-link'>
              Cart
              {/* Muestra el número de artículos en el carrito */}
            </Link>
            {/* TAREA 20: Muestra 'Login' o el nombre del usuario con un menú */}
            <Link to='/login' className='nav-link'>Login</Link>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
