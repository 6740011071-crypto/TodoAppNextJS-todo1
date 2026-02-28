"use client"

interface ProductItem {
  id: number;
  title: string;
  price: number;
  image: string;
}

interface Props {
  product: ProductItem;
}

const ProductCard = ({ product }: Props) => {
  return (
    <div className="border rounded-lg p-4 shadow hover:shadow-lg transition bg-white">
      <img
        src={product.image}
        alt={product.title}
        className="h-40 w-full object-contain mb-4"
      />

      <h3 className="text-black font-semibold line-clamp-2">
        {product.title}
      </h3>

      <p className="text-blue-600 font-bold mt-2">
        ${product.price}
      </p>
    </div>
  );
};

export default ProductCard;