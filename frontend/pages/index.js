import Link from 'next/link';
import Image from 'next/image';

export async function getServerSideProps() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'}/api/products`);
    const data = await res.json();
    return { props: { products: data.items || [] } };
  } catch (err) {
    return { props: { products: [] } };
  }
}

export default function Home({ products }) {
  return (
    <div>
      <h2 className="text-2xl mb-4">Products</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {products.map(p => (
          <div key={p._id} className="border p-3 rounded">
            <Image src={p.images?.[0] || 'https://via.placeholder.com/400x300'} alt={p.title} width={400} height={300} />
            <h3 className="text-lg font-semibold mt-2">{p.title}</h3>
            <p className="mt-1">₹{p.price}</p>
            <Link href={`/products/${p._id}`}><a className="inline-block mt-2 text-blue-600">View →</a></Link>
          </div>
        ))}
      </div>
    </div>
  );
}
