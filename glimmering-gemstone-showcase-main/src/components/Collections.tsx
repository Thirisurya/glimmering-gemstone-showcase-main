import ringsImage from '@/assets/collection-rings.jpg';
import necklacesImage from '@/assets/collection-necklaces.jpg';
import earringsImage from '@/assets/collection-earrings.jpg';
import braceletsImage from '@/assets/collection-bracelets.jpg';

const collections = [
  {
    id: 1,
    name: 'Rings',
    count: '42 pieces',
    image: ringsImage,
    size: 'large',
  },
  {
    id: 2,
    name: 'Necklaces',
    count: '38 pieces',
    image: necklacesImage,
    size: 'small',
  },
  {
    id: 3,
    name: 'Earrings',
    count: '56 pieces',
    image: earringsImage,
    size: 'small',
  },
  {
    id: 4,
    name: 'Bracelets',
    count: '29 pieces',
    image: braceletsImage,
    size: 'large',
  },
];

const Collections = () => {
  return (
    <section id="collections" className="py-20 lg:py-32 bg-cream-dark">
      <div className="container-luxury">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <p className="section-subtitle mb-3">Browse By</p>
          <h2 className="section-title">Collections</h2>
        </div>

        {/* Collections Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {collections.map((collection, index) => (
            <div
              key={collection.id}
              id={collection.name.toLowerCase()}
              className={`group relative overflow-hidden bg-background cursor-pointer ${
                index === 0 || index === 3
                  ? 'col-span-2 lg:col-span-2 aspect-[2/1] lg:aspect-[16/9]'
                  : 'col-span-1 aspect-[3/4]'
              }`}
            >
              <img
                src={collection.image}
                alt={collection.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-foreground/20 group-hover:bg-foreground/40 transition-colors duration-300" />
              
              {/* Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-background">
                <h3 className="text-xl lg:text-3xl font-serif font-medium mb-1">
                  {collection.name}
                </h3>
                <p className="text-sm opacity-80">{collection.count}</p>
                <span className="mt-4 px-6 py-2 border border-background/80 text-xs uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Explore
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Collections;
