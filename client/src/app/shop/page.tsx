'use client';

import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import { useCart } from '../context/CartContext';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
const categories = ['All', 'Heels', 'Watches', 'Caps', 'Bags', 'Shoes', 'Clothing'];

const products = [
  { id: '1', name: 'Modern Heels', price: 29.06, image: '/products/heels.jpg', category: 'Heels' },
  { id: '2', name: 'Elegant Smartwatch', price: 63.38, image: '/products/smartwatch.jpg', category: 'Watches' },
  { id: '3', name: 'Urban Luxury Watch', price: 97.29, image: '/products/luxury_watch.jpg', category: 'Watches' },
  { id: '4', name: 'Modern Luxury Watch', price: 100.08, image: '/products/luxury_watch.jpg', category: 'Watches' },
  { id: '5', name: 'Modern Boots', price: 27.09, image: '/products/boots.jpg', category: 'Shoes' },
  { id: '6', name: 'Modern Cap', price: 37.13, image: '/products/cap.jpg', category: 'Caps' },
  { id: '7', name: 'Trendy Luxury Watch', price: 108.15, image: '/products/luxury_watch.jpg', category: 'Watches' },
  { id: '8', name: 'Trendy Analog Watch', price: 39.82, image: '/products/analog_watch.jpg', category: 'Watches' },
  { id: '9', name: 'Stylish Cap', price: 147.48, image: '/products/cap.jpg', category: 'Caps' },
  { id: '10', name: 'Modern Belt', price: 99.32, image: '/products/belt.jpg', category: 'Clothing' },
  { id: '11', name: 'Classic Sneakers', price: 31.11, image: '/products/sneakers.jpg', category: 'Shoes' },
  { id: '12', name: 'Casual Wallet', price: 28.36, image: '/products/wallet.jpg', category: 'Clothing' },
  { id: '13', name: 'Stylish Shorts', price: 83.15, image: '/products/shorts.jpg', category: 'Clothing' },
  { id: '14', name: 'Classic Gloves', price: 75.62, image: '/products/gloves.jpg', category: 'Clothing' },
  { id: '15', name: 'Modern T-shirt', price: 134.14, image: '/products/t-shirt.jpg', category: 'Clothing' },
  { id: '16', name: 'Slim Fit Jeans', price: 52.49, image: '/products/jeans.jpg', category: 'Clothing' },
  { id: '17', name: 'Leather Wallet', price: 39.99, image: '/products/wallet.jpg', category: 'Clothing' },
  { id: '18', name: 'Athletic Shorts', price: 24.95, image: '/products/shorts.jpg', category: 'Clothing' },
  { id: '19', name: 'Canvas Backpack', price: 45.50, image: '/products/backpack.jpg', category: 'Bags' },
  { id: '20', name: 'Printed T-shirt', price: 19.99, image: '/products/t-shirt.jpg', category: 'Clothing' },
  { id: '21', name: 'Hooded Sweatshirt', price: 55.75, image: '/products/hoodie.jpg', category: 'Clothing' },
  { id: '22', name: 'Running Shoes', price: 89.90, image: '/products/sneakers.jpg', category: 'Shoes' },
  { id: '23', name: 'Woolen Scarf', price: 21.50, image: '/products/scarf.jpg', category: 'Clothing' },
  { id: '24', name: 'Sport Watch', price: 78.30, image: '/products/smartwatch.jpg', category: 'Watches' },
  { id: '25', name: 'Leather Belt', price: 35.00, image: '/products/belt.jpg', category: 'Clothing' },
  { id: '26', name: 'Formal Shoes', price: 102.99, image: '/products/formal_shoes.jpg', category: 'Shoes' },
  { id: '27', name: 'Classic Hoodie', price: 49.95, image: '/products/hoodie.jpg', category: 'Clothing' },
  { id: '28', name: 'Denim Jacket', price: 72.10, image: '/products/jacket.jpg', category: 'Clothing' },
  { id: '29', name: 'Round Sunglasses', price: 25.99, image: '/products/sunglasses.jpg', category: 'Clothing' },
  { id: '30', name: 'Leather Gloves', price: 44.20, image: '/products/gloves.jpg', category: 'Clothing' },
  { id: '31', name: 'Wristband Watch', price: 59.50, image: '/products/analog_watch.jpg', category: 'Watches' },
  { id: '32', name: 'Bomber Jacket', price: 80.00, image: '/products/jacket.jpg', category: 'Clothing' },
  { id: '33', name: 'Casual Loafers', price: 65.10, image: '/products/loafers.jpg', category: 'Shoes' },
  { id: '34', name: 'Basic Crew Neck Tee', price: 22.95, image: '/products/t-shirt.jpg', category: 'Clothing' },
  { id: '35', name: 'Cotton Chinos', price: 47.80, image: '/products/chinos.jpg', category: 'Clothing' },
  { id: '36', name: 'Winter Beanie', price: 18.45, image: '/products/beanie.jpg', category: 'Caps' },
  { id: '37', name: 'Slim Fit Polo', price: 34.65, image: '/products/polo.jpg', category: 'Clothing' },
  { id: '38', name: 'Denim Cap', price: 20.50, image: '/products/cap.jpg', category: 'Caps' },
  { id: '39', name: 'Plaid Shirt', price: 43.25, image: '/products/plaid_shirt.jpg', category: 'Clothing' },
  { id: '40', name: 'Canvas Tote Bag', price: 26.70, image: '/products/tote.jpg', category: 'Bags' },
  { id: '41', name: 'Athletic Leggings', price: 38.90, image: '/products/leggings.jpg', category: 'Clothing' },
  { id: '42', name: 'Suede Loafers', price: 59.00, image: '/products/loafers.jpg', category: 'Shoes' },
  { id: '43', name: 'Designer Watch', price: 129.99, image: '/products/luxury_watch.jpg', category: 'Watches' },
  { id: '44', name: 'Graphic Tee', price: 27.40, image: '/products/t-shirt.jpg', category: 'Clothing' },
  { id: '45', name: 'Classic Cardigan', price: 68.80, image: '/products/cardigan.jpg', category: 'Clothing' },
];

export default function ShopPage() {
  const { addToCart } = useCart();
  const searchParams = useSearchParams();

  // Get category from URL, default to 'All'
  const selectedCategory = searchParams.get('category')?.toLowerCase() || 'all';

  const handleAddToCart = (product: any) => {
    addToCart(product);
    toast.success(`${product.name} added to cart!`);
  };

  // Filter products by selected category
  const filteredProducts =
    selectedCategory === 'all'
      ? products
      : products.filter(
          (product) => product.category.toLowerCase() === selectedCategory
        );

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold mb-8 text-center">Shop Our Products</h1>

      {/* Category filter buttons */}
      <div className="flex justify-center mb-8 space-x-4 flex-wrap overflow-x-auto max-w-full px-2 sm:px-0 whitespace-nowrap scrollbar-hide custom-category-scroll">

        {categories.map((category) => {
          const isSelected = category.toLowerCase() === selectedCategory;
          return (
            <Button
              key={category}
              variant={isSelected ? 'default' : 'outline'}
              className="capitalize"
              asChild
            >
              {/* Use Link to update URL */}
              <a href={`/shop?category=${category === 'All' ? 'All' : category.toLowerCase()}`}>
                {category}
              </a>
            </Button>
          );
        })}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className="border rounded-lg p-4 shadow hover:shadow-lg transition"
          >
            <Image
              src={product.image}
              alt={product.name}
              width={400}
              height={300}
              className="rounded-lg mb-4"
            />
            <h3 className="text-xl font-semibold">{product.name}</h3>
            <p className="text-gray-500 mb-2">${product.price.toFixed(2)}</p>
            <Button onClick={() => handleAddToCart(product)}>Add to Cart</Button>
          </div>
        ))}
      </div>
    </div>
  );
}
