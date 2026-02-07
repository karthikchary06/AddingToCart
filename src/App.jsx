import Header from "./components/Header";
import ProductList from "./components/Product";
import Cart from "./components/Cart";

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Header />

      <main className="max-w-7xl mx-auto p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        <section className="md:col-span-2">
          <h2 className="text-lg font-semibold mb-4">Products</h2>
          <ProductList />
        </section>

        <section className="bg-white rounded-lg shadow p-4">
          <h2 className="text-lg font-semibold mb-4">My Cart</h2>
          <Cart />
        </section>
      </main>
    </div>
  );
}

export default App;
