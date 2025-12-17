import { Eye } from 'lucide-react';
import productRing from '@/assets/product-ring-1.jpg';
import productNecklace from '@/assets/product-necklace-1.jpg';
import productEarrings from '@/assets/product-earrings-1.jpg';
import productBracelet from '@/assets/product-bracelet-1.jpg';

const recentProducts = [
  {
    id: 1,
    name: 'Diamond Solitaire Ring',
    price: 2499,
    originalPrice: 2999,
    image: productRing,
  },
  {
    id: 2,
    name: 'Pearl Drop Necklace',
    price: 899,
    originalPrice: null,
    image: productNecklace,
  },
  {
    id: 3,
    name: 'Crystal Stud Earrings',
    price: 349,
    originalPrice: 449,
    image: productEarrings,
  },
  {
    id: 4,
    name: 'Gold Chain Bracelet',
    price: 599,
    originalPrice: null,
    image: productBracelet,
  },
];

const RecentlyViewed = () => {
  return (
    <section className="py-16 lg:py-24 bg-secondary/30">
      <div className="container-luxury">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-3">
            <Eye className="w-5 h-5 text-primary" />
            <h2 className="font-display text-2xl lg:text-3xl font-semibold text-foreground">
              Recently Viewed
            </h2>
          </div>
          <a
            href="#"
            className="text-sm text-primary hover:text-primary/80 transition-colors underline underline-offset-4"
          >
            View All
          </a>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {recentProducts.map((product) => (
            <div
              key={product.id}
              className="group bg-background rounded-lg overflow-hidden shadow-sm hover:shadow-elegant transition-all duration-300"
            >
              {/* Product Image */}
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {product.originalPrice && (
                  <span className="absolute top-3 left-3 bg-destructive text-destructive-foreground text-xs px-2 py-1 rounded">
                    Sale
                  </span>
                )}
              </div>

              {/* Product Info */}
              <div className="p-4">
                <h3 className="font-medium text-sm text-foreground mb-2 line-clamp-1">
                  {product.name}
                </h3>
                <div className="flex items-center gap-2">
                  <span className="text-primary font-semibold">
                    ${product.price.toLocaleString()}
                  </span>
                  {product.originalPrice && (
                    <span className="text-muted-foreground text-sm line-through">
                      ${product.originalPrice.toLocaleString()}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RecentlyViewed;
