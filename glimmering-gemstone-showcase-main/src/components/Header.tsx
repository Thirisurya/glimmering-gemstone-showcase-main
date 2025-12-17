import { useState, useEffect } from 'react';
import { Menu, X, Search, ShoppingBag, User, Heart } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'New Arrivals', href: '#new-arrivals' },
    { name: 'Collections', href: '#collections' },
    { name: 'Rings', href: '#rings' },
    { name: 'Necklaces', href: '#necklaces' },
    { name: 'Earrings', href: '#earrings' },
    { name: 'Bracelets', href: '#bracelets' },
    { name: 'Gifts', href: '#gifts' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const headerOffset = 120;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-background/95 backdrop-blur-md shadow-soft'
          : 'bg-transparent'
      }`}
    >
      {/* Top announcement bar */}
      <div className="bg-foreground text-background text-center py-2 text-xs tracking-widest uppercase">
        Complimentary shipping on orders over $150
      </div>

      <div className="container-luxury">
        <div className="flex items-center justify-between py-4 lg:py-5">
          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2 -ml-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Logo */}
          <a href="/" className="flex-shrink-0">
            <h1 className="text-2xl lg:text-3xl font-serif font-medium tracking-tight">
              LUMIÈRE
            </h1>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="nav-link text-sm tracking-wide"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right icons */}
          <div className="flex items-center space-x-4">
            <button className="hidden sm:block p-2 hover:text-primary transition-colors" aria-label="Search">
              <Search size={20} />
            </button>
            <button className="hidden sm:block p-2 hover:text-primary transition-colors" aria-label="Account">
              <User size={20} />
            </button>
            <button className="p-2 hover:text-primary transition-colors" aria-label="Wishlist">
              <Heart size={20} />
            </button>
            <button className="p-2 hover:text-primary transition-colors relative" aria-label="Cart">
              <ShoppingBag size={20} />
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center">
                0
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`lg:hidden fixed inset-0 top-[88px] bg-background z-40 transition-transform duration-300 ${
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <nav className="flex flex-col p-6 space-y-4">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-lg font-medium py-2 border-b border-border"
              onClick={(e) => handleNavClick(e, link.href)}
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4 flex items-center space-x-4">
            <button className="p-2" aria-label="Search">
              <Search size={24} />
            </button>
            <button className="p-2" aria-label="Account">
              <User size={24} />
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
