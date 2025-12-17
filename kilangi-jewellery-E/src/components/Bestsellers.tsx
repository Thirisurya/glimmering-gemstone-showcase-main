import { Heart } from 'lucide-react';
import ringImage from '@/assets/product-ring-1.jpg';
import necklaceImage from '@/assets/product-necklace-1.jpg';
import earringsImage from '@/assets/product-earrings-1.jpg';
import braceletImage from '@/assets/product-bracelet-1.jpg';

const products = [
  {
    id: 1,
    name: 'Eternity Band',
    category: 'Rings',
    price: 148,
    originalPrice: null,
    image: ringImage,
    badge: 'Best Seller',
  },
  {
    id: 2,
    name: 'Delicate Chain Necklace',
    category: 'Necklaces',
    price: 168,
    originalPrice: 198,
    image: necklaceImage,
    badge: 'Sale',
  },
  {
    id: 3,
    name: 'Classic Hoops',
    category: 'Earrings',
    price: 128,
    originalPrice: null,
    image: earringsImage,
    badge: null,
  },
  {
    id: 4,
    name: 'Minimalist Bangle',
    category: 'Bracelets',
    price: 188,
    originalPrice: null,
    image: braceletImage,
    badge: 'New',
  },
];

const Bestsellers = () => {
  return (
    <section id="bestsellers" className="py-20 lg:py-32">
      <div className="container-luxury">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <p className="section-subtitle mb-3">Curated For You</p>
          <h2 className="section-title">Bestsellers</h2>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8">
          {products.map((product) => (
            <article key={product.id} className="product-card group">
              {/* Image Container */}
              <div className="relative aspect-square overflow-hidden bg-cream-dark">
                <img
                  src={product.image}
                  alt={product.name}
                  className="product-card-image group-hover:scale-105"
                />
                
                {/* Badge */}
                {product.badge && (
                  <span
                    className={`absolute top-3 left-3 px-3 py-1 text-xs font-medium tracking-wide uppercase ${
                      product.badge === 'Sale'
                        ? 'bg-destructive text-destructive-foreground'
                        : product.badge === 'New'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-foreground text-background'
                    }`}
                  >
                    {product.badge}
                  </span>
                )}

                {/* Wishlist Button */}
                <button
                  className="absolute top-3 right-3 w-9 h-9 bg-background/80 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-background"
                  aria-label="Add to wishlist"
                >
                  <Heart size={18} className="text-foreground" />
                </button>

                {/* Quick Add */}
                <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-background/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className="w-full py-2.5 bg-foreground text-background text-xs font-medium tracking-wider uppercase hover:bg-primary transition-colors">
                    Quick Add
                  </button>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-4 text-center">
                <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                  {product.category}
                </p>
                <h3 className="font-medium mb-2 group-hover:text-primary transition-colors">
                  {product.name}
                </h3>
                <div className="flex items-center justify-center gap-2">
                  <span className="font-medium">${product.price}</span>
                  {product.originalPrice && (
                    <span className="text-sm text-muted-foreground line-through">
                      ${product.originalPrice}
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <a href="#shop" className="btn-outline-gold">
            View All Products
          </a>
        </div>
      </div>
    </section>
  );
};

export default Bestsellers;
