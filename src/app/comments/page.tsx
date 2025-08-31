import { memo } from "react";

const Comments = async () => {
  const response = await fetch("https://dummyjson.com/comments");
  const data = await response.json();

  return (
    <main className="container mx-auto px-6 py-10">
      <h2 className="text-3xl font-bold mb-8 text-center">Comments</h2>

      <div className="grid grid-cols-3 gap-8 space-y-6">
        {data?.comments?.map((comment: any) => (
          <div
            key={comment.id}
            className="p-5 border rounded-xl shadow-sm bg-white hover:shadow-md transition"
          >
            <p className="text-gray-800 mb-2">“{comment.body}”</p>
            <p className="text-sm text-gray-500">
              ID: {comment.user?.id}
            </p>
            <p className="text-xs text-gray-400">
              Пост ID: {comment.postId}
            </p>
          </div>
        ))}
      </div>
    </main>
  );
};

export default memo(Comments);
