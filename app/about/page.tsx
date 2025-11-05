// This file runs on the server by default (no need for "use client")
export default async function About() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts/1", {
    cache: "force-cache", // = static generation (like getStaticProps)
    // cache: "no-store", // disables caching = always fetch fresh data
  });

  const post = await res.json();

  // console.log("---", post);
  return (
    <div>
      <h1>{post.title}</h1>
    </div>
  );
}
