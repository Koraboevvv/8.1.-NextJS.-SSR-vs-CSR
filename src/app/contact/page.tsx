// import Image from "next/image";
import { memo } from "react";

const Contact = async () => {
  const response = await fetch("https://dummyjson.com/users");
  const data = await response.json();

  return (
    <main className="container mx-auto px-6 py-10">
      <h2 className="text-3xl font-bold mb-8 text-center">Users</h2>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {data?.users?.map((user: any) => (
          <div
            key={user.id}
            className="group border rounded-2xl shadow-md overflow-hidden bg-white transition hover:shadow-xl hover:-translate-y-1"
          >
            <div className="p-5 flex flex-col justify-between">
              <h3 className="text-lg font-semibold mb-2">
                {user.firstName} {user.lastName}
              </h3>
              <p className="text-gray-600 text-sm mb-2">
                 {user.email}
              </p>

              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-blue-600">
                  {user.age} years
                </span>
                <button className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition">
                  Профиль
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
};

export default memo(Contact);
