import { useEffect, useState } from 'react';
import axios from 'axios';
import Product from '../components/Product';

const HomePage = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      const { data } = await axios.get('/api/products');
      setProducts(data);
    };

    fetchProducts();
  }, []);

  return (
    <>
      <h1>Latest Products</h1>
      <div className='row'>
        {products.map((product) => (
          <div key={product._id} className='col-sm-12 col-md-6 col-lg-4 col-xl-3'>
            <Product product={product} />
          </div>
        ))}
      </div>
    </>
  );
};

export default HomePage;
