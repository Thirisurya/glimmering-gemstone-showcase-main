import heroImage from '@/assets/hero-jewelry.jpg';

const PromoBanner = () => {
  return (
    <section id="new-arrivals" className="py-20 lg:py-32">
      <div className="container-luxury">
        <div className="relative overflow-hidden bg-cream-dark">
          <div className="grid lg:grid-cols-2 min-h-[500px]">
            {/* Image Side */}
            <div className="relative h-64 lg:h-auto">
              <img
                src={heroImage}
                alt="New arrival jewelry collection"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-cream-dark/80 via-transparent to-transparent" />
            </div>

            {/* Content Side */}
            <div className="flex items-center p-8 lg:p-16">
              <div>
                <span className="inline-block px-4 py-1.5 bg-primary text-primary-foreground text-xs font-medium tracking-wider uppercase mb-6">
                  New Arrival
                </span>
                <h2 className="text-3xl lg:text-5xl font-serif font-medium mb-4 leading-tight">
                  The Celestial
                  <br />
                  Collection
                </h2>
                <p className="text-muted-foreground text-lg mb-8 max-w-md">
                  Inspired by the night sky, our newest collection features 
                  delicate pieces adorned with starlight-catching details.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a href="#shop" className="btn-gold">
                    Shop Now
                  </a>
                  <a href="#lookbook" className="btn-outline-gold">
                    View Lookbook
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromoBanner;
