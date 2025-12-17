import heroImage from '@/assets/hero-jewelry.jpg';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-28 lg:pt-0">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Elegant woman wearing gold jewelry"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="container-luxury relative z-10">
        <div className="max-w-xl lg:max-w-2xl">
          <p className="section-subtitle mb-4 animate-fade-up [animation-delay:100ms] [animation-fill-mode:both]">
            The New Collection
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-serif font-medium leading-tight mb-6 animate-fade-up [animation-delay:200ms] [animation-fill-mode:both]">
            Timeless
            <br />
            <span className="italic text-primary">Elegance</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-md animate-fade-up [animation-delay:300ms] [animation-fill-mode:both]">
            Discover our handcrafted pieces, designed to celebrate life's most precious moments.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-up [animation-delay:400ms] [animation-fill-mode:both]">
            <a href="#bestsellers" className="btn-gold">
              Shop Collection
            </a>
            <a href="#about" className="btn-outline-gold">
              Our Story
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-foreground/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-foreground/30 rounded-full mt-2" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
