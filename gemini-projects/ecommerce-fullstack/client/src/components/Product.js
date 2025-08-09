import { Link } from 'react-router-dom';

const Product = ({ product }) => {
  const addToCartHandler = () => {
    // TAREA 13: Implementa la lógica para añadir al carrito.
    // Deberás despachar una acción de Redux.
    console.log('Añadir al carrito no implementado');
  };

  return (
    <div className='card'>
      <Link to={`/product/${product._id}`}>
        <img src={product.image} className='card-img-top' alt={product.name} />
      </Link>

      <div className='card-body'>
        <Link to={`/product/${product._id}`}>
          <div className='card-title'>
            <strong>{product.name}</strong>
          </div>
        </Link>

        <h3 className='card-text'>${product.price}</h3>
        <button onClick={addToCartHandler} className='btn'>
          Add To Cart
        </button>
      </div>
    </div>
  );
};

export default Product;
