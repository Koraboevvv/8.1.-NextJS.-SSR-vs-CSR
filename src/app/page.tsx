import { log } from "console";
import Image from "next/image";

export default async function Home() {
  const response = await fetch("https://dummyjson.com/products"); 
  const data = await response.json();

  return (
    <main className="container mx-auto px-6 py-10">
      <h2 className="text-3xl font-bold mb-8 text-center">Products</h2>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {data?.products?.map((product: any) => (
          <div
            key={product.id}
            className="group border rounded-2xl shadow-md overflow-hidden bg-white transition hover:shadow-xl hover:-translate-y-1"
          >
            <div className="relative w-full h-56">
              <Image
                src={product.thumbnail}
                alt={product.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform"
              />
            </div>

            <div className="p-5 flex flex-col justify-between">
              <h3 className="text-lg font-semibold mb-2  transition">
                {product.title}
              </h3>
              <p className="text-gray-600 text-sm line-clamp-2 mb-4">
                {product.description}
              </p>

              <div className="flex items-center justify-between">
                <span className="text-xl font-bold text-green-600">
                  ${product.price}
                </span>
                <button className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition">
                  Купить
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
