import { Gift, Heart, Sparkles } from 'lucide-react';

const giftCategories = [
  {
    icon: Gift,
    title: 'Birthday',
    description: 'Celebrate another year with the gift of timeless elegance',
    link: '#birthday-gifts',
  },
  {
    icon: Heart,
    title: 'Anniversary',
    description: 'Mark your milestone with a piece as enduring as your love',
    link: '#anniversary-gifts',
  },
  {
    icon: Sparkles,
    title: 'Engagement',
    description: 'Begin your forever with a symbol of your commitment',
    link: '#engagement-gifts',
  },
];

const GiftingSection = () => {
  return (
    <section id="gifts" className="py-20 lg:py-32">
      <div className="container-luxury">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <p className="section-subtitle mb-3">Find The Perfect</p>
          <h2 className="section-title">Gift Guide</h2>
        </div>

        {/* Gift Categories */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {giftCategories.map((category) => (
            <a
              key={category.title}
              href={category.link}
              className="group relative p-8 lg:p-12 bg-cream-dark border border-transparent hover:border-primary/20 transition-all duration-500 text-center"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 mb-6 rounded-full bg-background group-hover:bg-primary group-hover:shadow-gold transition-all duration-300">
                <category.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <h3 className="text-xl lg:text-2xl font-serif font-medium mb-3">
                {category.title}
              </h3>
              <p className="text-muted-foreground text-sm lg:text-base mb-6">
                {category.description}
              </p>
              <span className="inline-flex items-center text-sm font-medium text-primary group-hover:gap-2 transition-all">
                Shop Now
                <svg
                  className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GiftingSection;
