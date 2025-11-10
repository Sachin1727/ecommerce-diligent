import '../styles/globals.css'
import { CartProvider } from '../src/context/CartContext';

function MyApp({ Component, pageProps }) {
  return (
    <CartProvider>
      <div className="min-h-screen">
        <header className="p-4 border-b">
          <div className="container mx-auto flex justify-between">
            <h1 className="text-xl font-bold">BuildYourOwn Shop</h1>
            <nav className="space-x-4">
              <a href="/">Home</a>
              <a href="/cart">Cart</a>
              <a href="/auth">Auth</a>
            </nav>
          </div>
        </header>
        <main className="container mx-auto p-4">
          <Component {...pageProps} />
        </main>
      </div>
    </CartProvider>
  );
}

export default MyApp;
