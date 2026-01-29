import { memo, useCallback, useMemo } from 'react';
import { ProductType } from '../page';
import { expensiveProcessing } from '../utils';
import Product from './Product';

interface ExpensiveComponentProps {
  products: ProductType[];
  marketData: string;
}

const ExpensiveComponentOptimized = memo(function ExpensiveComponent({
  products,
  marketData,
}: ExpensiveComponentProps) {
  console.log('🔵 ExpensiveComponentOptimized rendered');
  const calculateMarketData = useMemo(
    () => expensiveProcessing(marketData),
    [marketData],
  );

  const handleClick = useCallback((name: string) => {
    console.log(name);
  }, []);

  const createClickHandler = useCallback(
    (name: string) => () => handleClick(name),
    [handleClick],
  );

  return (
    <div>
      {products.map((product: ProductType, index: number) => (
        <Product
          key={index}
          onClick={createClickHandler(product.name)}
          name={product.name}
        />
      ))}
    </div>
  );
});

export default ExpensiveComponentOptimized;
