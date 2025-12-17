import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Mitchell',
    location: 'New York, NY',
    rating: 5,
    text: "The quality is absolutely stunning. I've received so many compliments on my necklace, and it still looks as beautiful as the day I bought it six months ago.",
    product: 'Delicate Chain Necklace',
  },
  {
    id: 2,
    name: 'Emma Thompson',
    location: 'Los Angeles, CA',
    rating: 5,
    text: "Lumière has become my go-to for everyday jewelry. The pieces are lightweight yet feel incredibly well-made. Perfect for someone who wants elegance without fuss.",
    product: 'Classic Hoops',
  },
  {
    id: 3,
    name: 'Jessica Chen',
    location: 'Chicago, IL',
    rating: 5,
    text: "I bought the eternity band as a gift for myself and couldn't be happier. The attention to detail is remarkable, and the customer service was exceptional.",
    product: 'Eternity Band',
  },
  {
    id: 4,
    name: 'Amanda Roberts',
    location: 'Austin, TX',
    rating: 5,
    text: "The sustainable practices really resonated with me. Knowing my jewelry is ethically made makes wearing it even more special. Beautiful inside and out!",
    product: 'Minimalist Bangle',
  },
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, nextSlide]);

  return (
    <section className="py-20 lg:py-32 bg-cream-dark overflow-hidden">
      <div className="container-luxury">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <p className="section-subtitle mb-3">What Our Customers Say</p>
          <h2 className="section-title">Reviews</h2>
        </div>

        {/* Carousel */}
        <div
          className="relative max-w-4xl mx-auto"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="w-full flex-shrink-0 px-4"
                >
                  <div className="bg-background p-8 lg:p-12 text-center shadow-soft">
                    {/* Rating */}
                    <div className="flex justify-center gap-1 mb-6">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star
                          key={i}
                          size={18}
                          className="fill-primary text-primary"
                        />
                      ))}
                    </div>

                    {/* Quote */}
                    <blockquote className="text-lg lg:text-xl text-foreground/90 mb-6 italic leading-relaxed">
                      "{testimonial.text}"
                    </blockquote>

                    {/* Author */}
                    <div>
                      <p className="font-medium">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {testimonial.location}
                      </p>
                      <p className="text-sm text-primary mt-2">
                        Purchased: {testimonial.product}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-12 w-10 h-10 bg-background shadow-soft rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-12 w-10 h-10 bg-background shadow-soft rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
            aria-label="Next testimonial"
          >
            <ChevronRight size={20} />
          </button>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'w-8 bg-primary'
                    : 'bg-foreground/20 hover:bg-foreground/40'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
