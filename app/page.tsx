'use client';

import { useState } from 'react';
import ExpensiveComponent from './components/Unoptimized';
import ExpensiveComponentOptimized from './components/Optimized';

export type ProductType = {
  id: string;
  name: string;
};

export default function Home() {
  'use memo';

  const [counter, setCounter] = useState(0);
  const [products, setProducts] = useState<ProductType[]>(
    Array.from({ length: 1000 }, (_, i) => ({
      id: i.toString(),
      name: `Product ${i}`,
    })),
  );

  return (
    <div className="p-6 flex flex-col gap-4">
      <button
        className="bg-amber-500 text-white w-full max-w-md rounded-md py-2 cursor-pointer m-auto"
        onClick={() => setCounter((c) => c + 1)}>
        Trigger Re-render (count: {counter})
      </button>

      <button
        className="bg-amber-500 text-white w-full max-w-md rounded-md py-2 cursor-pointer m-auto"
        onClick={() =>
          setProducts([...products, { id: 'x', name: 'Product x' }])
        }>
        Add Product
      </button>

      <ExpensiveComponent products={products} marketData="Hello World" />
      {/* <ExpensiveComponentOptimized
        products={products}
        marketData="Hello World"
      /> */}
    </div>
  );
}
