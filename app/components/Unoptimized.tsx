import { ProductType } from '../page';
import { expensiveProcessing } from '../utils';
import Product from './Product';

interface ExpensiveComponentProps {
  products: ProductType[];
  marketData: string;
}

function ExpensiveComponent({ products, marketData }: ExpensiveComponentProps) {
  console.log('🔴 ExpensiveComponent rendered');
  const calculateMarketData = expensiveProcessing(marketData);

  function handleClick(name: string) {
    console.log(name);
  }

  return (
    <div>
      {products.map((product: ProductType, index: number) => (
        <Product
          key={index}
          onClick={() => handleClick(product.name)}
          name={product.name}
        />
      ))}
    </div>
  );
}

export default ExpensiveComponent;
