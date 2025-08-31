import Image from 'next/image';
import { memo } from 'react';

const About = async () => {
  const response = await fetch("https://dummyjson.com/recipes"); 
  const data = await response.json();

  return (
    <main className="container mx-auto px-6 py-10">
      <h2 className="text-3xl font-bold mb-8 text-center">Recipes</h2>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {data?.recipes?.map((recipe: any) => (
          <div
            key={recipe.id}
            className="group border rounded-2xl shadow-md overflow-hidden bg-white transition hover:shadow-xl hover:-translate-y-1"
          >
            <div className="relative w-full h-56">
              <Image
                src={recipe.image}
                alt={recipe.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform"
              />
            </div>

            <div className="p-5 flex flex-col justify-between">
              <h3 className="text-lg font-semibold mb-2 transition">
                {recipe.name}
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                {recipe.cuisine} · {recipe.difficulty}  
              </p>
              <p className="text-gray-500 text-xs mb-4 line-clamp-2">
                Тип: {recipe.mealType?.join(", ")}
              </p>

              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-orange-600">
                  {recipe.caloriesPerServing} ккал / порция
                </span>
                <button className="px-4 py-2 rounded-lg bg-green-600 text-white text-sm font-medium hover:bg-green-700 transition">
                  Смотреть
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
};

export default memo(About);
