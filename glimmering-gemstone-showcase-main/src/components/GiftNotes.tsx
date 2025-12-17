import { Gift, Pen, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';

const GiftNotes = () => {
  return (
    <section className="py-16 lg:py-24 bg-primary/5">
      <div className="container-luxury">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Gift className="w-6 h-6 text-primary" />
              <span className="text-sm uppercase tracking-widest text-primary font-medium">
                Personalized Touch
              </span>
            </div>
            
            <h2 className="font-display text-3xl lg:text-4xl font-semibold text-foreground leading-tight">
              Add a Personal Gift Note
            </h2>
            
            <p className="text-muted-foreground text-lg leading-relaxed">
              Make your gift extra special with a handwritten-style message. 
              Perfect for birthdays, anniversaries, or any occasion worth celebrating.
            </p>

            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Pen className="w-5 h-5 text-primary" />
                </div>
                <span className="text-foreground">Elegant handwritten-style notes</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Heart className="w-5 h-5 text-primary" />
                </div>
                <span className="text-foreground">Premium gift packaging included</span>
              </li>
            </ul>

            <Button className="btn-gold mt-4">
              Add Gift Note at Checkout
            </Button>
          </div>

          {/* Right Visual */}
          <div className="relative">
            <div className="bg-background rounded-2xl p-8 shadow-elegant">
              <div className="border-2 border-dashed border-primary/30 rounded-xl p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                  <Gift className="w-8 h-8 text-primary" />
                </div>
                <p className="font-display text-xl text-foreground italic mb-2">
                  "To someone special..."
                </p>
                <p className="text-muted-foreground text-sm">
                  Your personalized message will appear on an elegant card inside the gift box.
                </p>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gold-gradient rounded-full opacity-20 blur-2xl" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary/20 rounded-full blur-3xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GiftNotes;
