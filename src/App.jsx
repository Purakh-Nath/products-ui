import { useEffect, useState } from "react";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://api.freeapi.app/api/v1/public/randomproducts?page=1&limit=12")
      .then((res) => res.json())
      .then((res) => {
        setProducts(res.data.data);
      })
      .catch((err) => console.log(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-950 text-zinc-100">
        Loading products...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 p-6">

      <div className="max-w-5xl mx-auto mb-8">
        <h1 className="text-3xl font-bold tracking-tight">
          Product Store
        </h1>
        <p className="text-zinc-400 text-sm mt-1">
          Clean e-commerce product listing UI
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

        {products.map((product) => (
          <div
            key={product.id}
            className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden hover:scale-[1.02] transition"
          >

            <div className="h-48 bg-zinc-800 flex items-center justify-center">
              <img
                src={product.thumbnail}
                alt={product.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-4 space-y-2">

              <h2 className="font-semibold text-lg line-clamp-1">
                {product.title}
              </h2>

              <p className="text-xs text-zinc-400">
                {product.brand} • {product.category}
              </p>

              <p className="text-sm text-zinc-300 line-clamp-2">
                {product.description}
              </p>

              <div className="flex items-center justify-between mt-3">

                <div>
                  <p className="text-green-400 font-bold">
                    ${product.price}
                  </p>
                  <p className="text-xs text-zinc-500">
                    ⭐ {product.rating} • Stock {product.stock}
                  </p>
                </div>

                <span className="text-xs bg-red-500/10 text-red-400 px-2 py-1 rounded">
                  -{product.discountPercentage.toFixed(0)}%
                </span>

              </div>

            </div>
          </div>
        ))}

      </div>
    </div>
  );
}

export default App;