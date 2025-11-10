import { useState, useContext } from 'react';
import CartContext from '../../src/context/CartContext';
import Image from 'next/image';

export async function getServerSideProps({ params }) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'}/api/products/${params.id}`);
  const product = await res.json();
  return { props: { product } };
}

export default function ProductPage({ product }) {
  const { dispatch } = useContext(CartContext);
  const [qty, setQty] = useState(1);

  function addToCart() {
    dispatch({ type: 'ADD', payload: { product: product._id, title: product.title, price: product.price, qty } });
    alert('Added to cart');
  }

  return (
    <div>
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <Image src={product.images?.[0] || 'https://via.placeholder.com/400x300'} alt={product.title} width={600} height={450} />
        </div>
        <div>
          <h2 className="text-2xl font-bold">{product.title}</h2>
          <p className="mt-2">₹{product.price}</p>
          <p className="mt-4">{product.description}</p>
          <div className="mt-4">
            <label>Qty</label>
            <input type="number" min="1" value={qty} onChange={e => setQty(Number(e.target.value))} className="border p-1 ml-2 w-20" />
          </div>
          <button onClick={addToCart} className="mt-4 px-4 py-2 bg-blue-600 text-white rounded">Add to cart</button>
        </div>
      </div>
    </div>
  );
}
