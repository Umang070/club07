//-----------APP Router-------

// "use client";
// import { useParams } from "next/navigation";

// export default function SportPage() {
//   const { id } = useParams();

//   return (
//     <div>
//       <h1>Sport {id}</h1>
//       <p>This is the sport page for item {id}.</p>
//     </div>
//   );
// }

// app/sports/[id]/page.tsx

///-----------Static Generation in Dynamic Routes--------------
export async function generateStaticParams() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  const posts = await res.json();

  return posts.slice(0, 10).map((post: any) => ({
    id: post?.id.toString(),
  }));
}

export default async function SportPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
    cache: "force-cache",
  });
  const post = await res.json();

  return (
    <div>
      <h1>{post.title}</h1>
      {/* <p>{post.body}</p> */}
    </div>
  );
}
