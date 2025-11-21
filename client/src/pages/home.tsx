import { useState, useEffect } from 'react';
import { Menu, X, MapPin, Clock, Phone, Mail, Instagram, Facebook, Twitter, Sun, Moon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useTheme } from '@/components/theme-provider';
import heroImage from '@assets/generated_images/hero_takoyaki_image.png';
import classicTakoyaki from '@assets/generated_images/classic_takoyaki_menu_item.png';
import spicyTakoyaki from '@assets/generated_images/spicy_takoyaki_menu_item.png';
import cheeseTakoyaki from '@assets/generated_images/cheese_takoyaki_menu_item.png';
import teriyakiTakoyaki from '@assets/generated_images/teriyaki_takoyaki_menu_item.png';
import seafoodTakoyaki from '@assets/generated_images/seafood_takoyaki_menu_item.png';
import veggieTakoyaki from '@assets/generated_images/veggie_takoyaki_menu_item.png';

const menuItems = [
  {
    id: 1,
    name: 'Classic Takoyaki',
    description: 'Traditional takoyaki with octopus, topped with our signature sauce, mayo, bonito flakes, and aonori',
    price: '$8.99',
    image: classicTakoyaki,
  },
  {
    id: 2,
    name: 'Spicy Inferno',
    description: 'For heat lovers! Packed with jalapeños, spicy sauce, and red chili flakes',
    price: '$9.99',
    image: spicyTakoyaki,
  },
  {
    id: 3,
    name: 'Cheese Explosion',
    description: 'Loaded with melted mozzarella and cheddar, oozing with every bite',
    price: '$10.99',
    image: cheeseTakoyaki,
  },
  {
    id: 4,
    name: 'Teriyaki Delight',
    description: 'Sweet and savory teriyaki glaze with sesame seeds and fresh scallions',
    price: '$9.49',
    image: teriyakiTakoyaki,
  },
  {
    id: 5,
    name: 'Seafood Special',
    description: 'Premium shrimp and squid with a hint of lemon and nori strips',
    price: '$12.99',
    image: seafoodTakoyaki,
  },
  {
    id: 6,
    name: 'Veggie Garden',
    description: 'Fresh vegetables including corn, edamame, and bell peppers with light soy glaze',
    price: '$8.49',
    image: veggieTakoyaki,
  },
];

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-background/95 backdrop-blur-md shadow-md' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <button
              onClick={() => scrollToSection('hero')}
              className="text-2xl md:text-3xl font-bold text-primary hover-elevate active-elevate-2 rounded-md px-2 py-1 transition-transform"
              data-testid="link-logo"
            >
              Takoyakoi
            </button>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <button
                onClick={() => scrollToSection('about')}
                className="text-foreground hover:text-primary transition-colors font-medium"
                data-testid="link-about"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection('menu')}
                className="text-foreground hover:text-primary transition-colors font-medium"
                data-testid="link-menu"
              >
                Menu
              </button>
              <button
                onClick={() => scrollToSection('location')}
                className="text-foreground hover:text-primary transition-colors font-medium"
                data-testid="link-location"
              >
                Location
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="text-foreground hover:text-primary transition-colors font-medium"
                data-testid="link-contact"
              >
                Contact
              </button>
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleTheme}
                className="rounded-full"
                data-testid="button-theme-toggle"
              >
                {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
              </Button>
              <Button 
                onClick={() => scrollToSection('contact')}
                className="rounded-full"
                data-testid="button-order-nav"
              >
                Order Now
              </Button>
            </div>

            {/* Mobile Menu Button & Theme Toggle */}
            <div className="md:hidden flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleTheme}
                className="rounded-full"
                data-testid="button-theme-toggle-mobile"
              >
                {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
              </Button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 hover-elevate active-elevate-2 rounded-md"
                data-testid="button-mobile-menu"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-background border-t border-border shadow-lg">
            <div className="px-4 py-4 space-y-3">
              <button
                onClick={() => scrollToSection('about')}
                className="block w-full text-left px-4 py-3 hover-elevate active-elevate-2 rounded-md font-medium transition-colors"
                data-testid="link-about-mobile"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection('menu')}
                className="block w-full text-left px-4 py-3 hover-elevate active-elevate-2 rounded-md font-medium transition-colors"
                data-testid="link-menu-mobile"
              >
                Menu
              </button>
              <button
                onClick={() => scrollToSection('location')}
                className="block w-full text-left px-4 py-3 hover-elevate active-elevate-2 rounded-md font-medium transition-colors"
                data-testid="link-location-mobile"
              >
                Location
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="block w-full text-left px-4 py-3 hover-elevate active-elevate-2 rounded-md font-medium transition-colors"
                data-testid="link-contact-mobile"
              >
                Contact
              </button>
              <Button 
                onClick={() => scrollToSection('contact')}
                className="w-full rounded-full mt-2"
                data-testid="button-order-mobile"
              >
                Order Now
              </Button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section 
        id="hero" 
        className="relative min-h-screen flex items-center justify-center"
        style={{
          backgroundImage: `linear-gradient(rgba(62, 39, 35, 0.4), rgba(62, 39, 35, 0.4)), url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight tracking-tight">
            Takoyakoi
          </h1>
          <p className="text-2xl sm:text-3xl lg:text-4xl text-white/95 mb-8 font-medium font-serif">
            Love at First Bite
          </p>
          <p className="text-lg sm:text-xl text-white/90 mb-12 max-w-2xl mx-auto leading-relaxed">
            Experience authentic Japanese takoyaki crafted with love and the finest ingredients. Every ball tells a story of tradition and flavor.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              onClick={() => scrollToSection('menu')}
              className="rounded-full text-lg px-8 py-6 bg-primary/90 backdrop-blur-sm hover:bg-primary border border-primary-border"
              data-testid="button-view-menu"
            >
              View Menu
            </Button>
            <Button 
              size="lg"
              variant="outline"
              onClick={() => scrollToSection('contact')}
              className="rounded-full text-lg px-8 py-6 bg-background/20 backdrop-blur-md text-white border-white/50 hover:bg-background/30"
              data-testid="button-order-hero"
            >
              Order Now
            </Button>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-16 md:py-24 lg:py-32 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground mb-6">
              Our Story
            </h2>
            <p className="font-serif text-sm text-muted-foreground mb-2">私たちの物語</p>
            <div className="w-20 h-1 bg-primary mx-auto mb-8 rounded-full"></div>
            <div className="space-y-6 text-base sm:text-lg leading-relaxed text-foreground/90">
              <p>
                Welcome to Takoyakoi, where every takoyaki ball is made with passion and authenticity. 
                Our journey began in Osaka, the birthplace of takoyaki, where our founder mastered the 
                art of creating these delicious golden spheres.
              </p>
              <p>
                Bringing this beloved street food tradition to you, we combine time-honored techniques 
                with creative flavors. Each takoyaki is prepared fresh to order, ensuring that crispy 
                exterior and tender, flavorful interior that makes takoyaki so irresistible.
              </p>
              <p>
                We source only the finest ingredients, from premium octopus to our secret-recipe batter. 
                Our dedication to quality and authentic taste has made us a favorite destination for 
                takoyaki lovers and curious food explorers alike.
              </p>
              <p className="font-medium text-primary text-xl">
                Come taste the love in every bite!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-16 md:py-24 lg:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground mb-6">
              Our Menu
            </h2>
            <p className="font-serif text-sm text-muted-foreground mb-2">メニュー</p>
            <div className="w-20 h-1 bg-primary mx-auto mb-6 rounded-full"></div>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover our delicious varieties of takoyaki, each crafted with care and bursting with flavor
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {menuItems.map((item, index) => (
              <Card 
                key={item.id}
                className="overflow-hidden hover-elevate active-elevate-2 transition-all duration-300 hover:-translate-y-1 rounded-2xl animate-fade-up"
                style={{
                  animationDelay: `${index * 100}ms`,
                  animationFillMode: 'backwards'
                }}
                data-testid={`card-menu-${item.id}`}
              >
                <div className="aspect-square overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl font-semibold text-foreground">
                      {item.name}
                    </h3>
                    <span className="text-xl font-semibold text-primary whitespace-nowrap ml-3" data-testid={`text-price-${item.id}`}>
                      {item.price}
                    </span>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Location & Hours Section */}
      <section id="location" className="py-16 md:py-24 lg:py-32 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground mb-6">
              Visit Us
            </h2>
            <p className="font-serif text-sm text-muted-foreground mb-2">訪問</p>
            <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
            {/* Location Card */}
            <Card className="p-8 rounded-2xl">
              <CardContent className="p-0 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-full">
                    <MapPin className="text-primary" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">Location</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      123 Takoyaki Street<br />
                      Little Tokyo District<br />
                      San Francisco, CA 94102
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-full">
                    <Phone className="text-primary" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">Phone</h3>
                    <a 
                      href="tel:+14155551234" 
                      className="text-muted-foreground hover:text-primary transition-colors"
                      data-testid="link-phone"
                    >
                      (415) 555-1234
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-full">
                    <Mail className="text-primary" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">Email</h3>
                    <a 
                      href="mailto:hello@takoyakoi.com" 
                      className="text-muted-foreground hover:text-primary transition-colors"
                      data-testid="link-email"
                    >
                      hello@takoyakoi.com
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Hours Card */}
            <Card className="p-8 rounded-2xl">
              <CardContent className="p-0">
                <div className="flex items-start gap-4 mb-6">
                  <div className="p-3 bg-primary/10 rounded-full">
                    <Clock className="text-primary" size={24} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-foreground mb-4">Hours of Operation</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-foreground font-medium">Monday - Thursday</span>
                        <span className="text-muted-foreground">11:00 AM - 9:00 PM</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-foreground font-medium">Friday - Saturday</span>
                        <span className="text-muted-foreground">11:00 AM - 10:00 PM</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-foreground font-medium">Sunday</span>
                        <span className="text-muted-foreground">12:00 PM - 8:00 PM</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact / Order Section */}
      <section id="contact" className="py-16 md:py-24 lg:py-32 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold mb-6">
            Ready to Experience Takoyakoi?
          </h2>
          <p className="text-lg sm:text-xl mb-8 opacity-95 leading-relaxed max-w-2xl mx-auto">
            Order now for pickup or delivery and taste the authentic flavors of Japan. 
            We can't wait to serve you!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              variant="secondary"
              className="rounded-full text-lg px-8 py-6"
              data-testid="button-call-order"
            >
              <Phone className="mr-2" size={20} />
              Call to Order
            </Button>
            <Button 
              size="lg"
              className="rounded-full text-lg px-8 py-6 bg-background text-foreground hover:bg-background/90 border border-background"
              data-testid="button-order-online"
            >
              Order Online
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary text-secondary-foreground py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {/* About Column */}
            <div>
              <h3 className="text-2xl font-bold mb-4">Takoyakoi</h3>
              <p className="text-secondary-foreground/80 leading-relaxed">
                Authentic Japanese takoyaki made with love and tradition. 
                Experience the taste of Osaka in every bite.
              </p>
            </div>

            {/* Quick Links Column */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2">
                <button 
                  onClick={() => scrollToSection('about')}
                  className="block hover:text-primary transition-colors"
                  data-testid="link-about-footer"
                >
                  About Us
                </button>
                <button 
                  onClick={() => scrollToSection('menu')}
                  className="block hover:text-primary transition-colors"
                  data-testid="link-menu-footer"
                >
                  Menu
                </button>
                <button 
                  onClick={() => scrollToSection('location')}
                  className="block hover:text-primary transition-colors"
                  data-testid="link-location-footer"
                >
                  Location & Hours
                </button>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="block hover:text-primary transition-colors"
                  data-testid="link-contact-footer"
                >
                  Contact
                </button>
              </div>
            </div>

            {/* Social Column */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
              <div className="flex gap-4">
                <a 
                  href="https://instagram.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 bg-secondary-foreground/10 hover-elevate active-elevate-2 rounded-full transition-colors"
                  aria-label="Instagram"
                  data-testid="link-instagram"
                >
                  <Instagram size={20} />
                </a>
                <a 
                  href="https://facebook.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 bg-secondary-foreground/10 hover-elevate active-elevate-2 rounded-full transition-colors"
                  aria-label="Facebook"
                  data-testid="link-facebook"
                >
                  <Facebook size={20} />
                </a>
                <a 
                  href="https://twitter.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 bg-secondary-foreground/10 hover-elevate active-elevate-2 rounded-full transition-colors"
                  aria-label="Twitter"
                  data-testid="link-twitter"
                >
                  <Twitter size={20} />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-secondary-foreground/20 pt-8 text-center text-secondary-foreground/70">
            <p>&copy; {new Date().getFullYear()} Takoyakoi. All rights reserved. Made with ❤️ and takoyaki.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
