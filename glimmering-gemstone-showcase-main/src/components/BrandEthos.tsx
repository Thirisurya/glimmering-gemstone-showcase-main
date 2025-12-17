import { Leaf, Heart, Award } from 'lucide-react';

const BrandEthos = () => {
  return (
    <section id="about" className="py-20 lg:py-32 bg-foreground text-background">
      <div className="container-luxury">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <div>
            <p className="text-sm tracking-widest uppercase text-background/60 mb-4">
              Our Story
            </p>
            <h2 className="text-3xl lg:text-5xl font-serif font-medium mb-6 leading-tight">
              Crafted with Purpose,
              <br />
              <span className="italic text-gold">Worn with Intention</span>
            </h2>
            <p className="text-background/80 text-lg mb-8 leading-relaxed">
              At Lumière, we believe jewelry should be more than decoration—it should 
              be a reflection of your values. Every piece is thoughtfully designed and 
              ethically crafted, using recycled metals and conflict-free stones.
            </p>
            <a
              href="#sustainability"
              className="inline-flex items-center px-8 py-3.5 border border-background/40 text-background text-sm tracking-wider uppercase hover:bg-background hover:text-foreground transition-all duration-300"
            >
              Learn More
            </a>
          </div>

          {/* Right - Values */}
          <div className="grid gap-6">
            <div className="flex items-start gap-5 p-6 bg-background/5 backdrop-blur-sm">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center">
                <Leaf className="w-5 h-5 text-gold" />
              </div>
              <div>
                <h3 className="font-medium text-lg mb-2">Sustainable Materials</h3>
                <p className="text-background/70 text-sm">
                  100% recycled gold and silver, responsibly sourced gemstones, 
                  and eco-friendly packaging.
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-5 p-6 bg-background/5 backdrop-blur-sm">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center">
                <Heart className="w-5 h-5 text-gold" />
              </div>
              <div>
                <h3 className="font-medium text-lg mb-2">Ethical Craftsmanship</h3>
                <p className="text-background/70 text-sm">
                  Partnering with artisans who share our values, ensuring fair wages 
                  and safe working conditions.
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-5 p-6 bg-background/5 backdrop-blur-sm">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center">
                <Award className="w-5 h-5 text-gold" />
              </div>
              <div>
                <h3 className="font-medium text-lg mb-2">Lifetime Warranty</h3>
                <p className="text-background/70 text-sm">
                  We stand behind every piece. Free repairs, cleaning, and 
                  polishing for life.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandEthos;
