// This file runs on the server by default (no need for "use client")
import { Suspense } from "react";

// Static, pre-rendered content
function StaticContent() {
  return (
    <div>
      <h1>Welcome to Our Store</h1>
      <p>Browse our latest collection of products</p>
    </div>
  );
}

async function DynamicProducts() {
  const products = await fetch("https://jsonplaceholder.typicode.com/users", {
    // This cache option enables PPR
    cache: "no-store", // disables caching = always fetch fresh data
    //cache: "force-cache", // = static generation (like getStaticProps)
  }).then((res) => res.json());

  return (
    <div>
      {products.map((product: { id: string; name: string; price: number }) => (
        <div key={product.id}>
          <h2>{product.name}</h2>
          <p>{product.price}</p>
        </div>
      ))}
    </div>
  );
}

export default function About() {
  return (
    <main className="p-8">
      <StaticContent />

      {/* Dynamic content is loaded client-side with loading state */}
      <Suspense fallback={<div>Loading Products.....</div>}>
        <DynamicProducts />
      </Suspense>
    </main>
  );
}
