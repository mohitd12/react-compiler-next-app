interface ProductProps {
  onClick: () => void;
  name: string;
}

function Product({ onClick, name }: ProductProps) {
  return <div onClick={onClick}>{name}</div>;
}

export default Product;
