import { Sparkles, Feather, Shield, Recycle } from 'lucide-react';

const features = [
  {
    icon: Sparkles,
    title: 'Timeless Design',
    description: 'Crafted to transcend trends and last generations',
  },
  {
    icon: Feather,
    title: 'Lightweight Comfort',
    description: 'Designed for all-day wear without compromise',
  },
  {
    icon: Shield,
    title: 'Anti-Fade Finish',
    description: '18K gold vermeil that maintains its radiance',
  },
  {
    icon: Recycle,
    title: 'Sustainably Made',
    description: 'Ethically sourced materials & eco-friendly packaging',
  },
];

const Features = () => {
  return (
    <section className="py-16 lg:py-24 bg-cream-dark">
      <div className="container-luxury">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="text-center group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="inline-flex items-center justify-center w-14 h-14 mb-4 rounded-full bg-background border border-border group-hover:border-primary group-hover:shadow-gold transition-all duration-300">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-sm lg:text-base font-medium mb-2 tracking-wide">
                {feature.title}
              </h3>
              <p className="text-xs lg:text-sm text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
