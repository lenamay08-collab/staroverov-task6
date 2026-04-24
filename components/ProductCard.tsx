import Image from 'next/image';

interface ProductCardProps {
  id: number;
  name: string;
  price: number;
  category: string;
  description: string;
  image: string;
}

export function ProductCard({ name, price, description, image }: ProductCardProps) {
  return (
    <div className="border rounded-lg p-4 shadow hover:shadow-lg transition">
      <div className="relative h-48 w-full mb-4">
        <img
          src={image}
          alt={name}
          className="object-cover w-full h-full rounded-md"
        />
      </div>
      <h2 className="text-xl font-semibold mb-2">{name}</h2>
      <p className="text-gray-600 mb-2">{description}</p>
      <p className="text-lg font-bold text-blue-600">{price.toLocaleString()} ₽</p>
    </div>
  );
}