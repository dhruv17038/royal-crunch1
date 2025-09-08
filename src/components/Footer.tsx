import { Instagram, Mail, Phone, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import royalCrunchLogo from '@/assets/royal-crunch-logo.png'; // Make sure this path is correct

const Footer = () => {
  return (
    <footer className="relative bg-black text-white overflow-hidden">
      {/* Floating Background Elements */}
      <div className="absolute inset-0 overflow-hidden opacity-10">
        <div className="funky-blob w-32 h-32 top-10 left-10"></div>
        <div className="funky-blob w-24 h-24 top-20 right-20"></div>
        <div className="funky-blob w-40 h-40 bottom-10 left-1/4"></div>
      </div>

      <div className="relative container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <img src={royalCrunchLogo} alt="Royal Crunch Logo" className="h-10 w-10" />
              <div>
                <h3 className="text-2xl font-black text-white">ROYAL CRUNCH</h3>
                <p className="text-sm text-white/80">The Taste of India</p>
              </div>
            </div>
            <p className="text-white/90 mb-6 max-w-md">
              Experience the royal taste of India with our premium frozen foods. 
              Fresh from your freezer, restaurant-style flavor at home!
            </p>
            <div className="flex space-x-3">
              <a
                href="https://www.instagram.com/royal_crunch_?igsh=bHlkaWYyemIxdm5x"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  variant="outline"
                  size="sm"
                  className="border-white/30 text-white hover:bg-white/10"
                >
                  <Instagram className="h-4 w-4" />
                </Button>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-white">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="/" className="text-white/80 hover:text-white transition-colors">Home</a></li>
              <li><a href="/products" className="text-white/80 hover:text-white transition-colors">Our Products</a></li>
              <li><a href="/about" className="text-white/80 hover:text-white transition-colors">About Us</a></li>
              <li><a href="/contact" className="text-white/80 hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-white">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-white/80">
                <Phone className="h-4 w-4" />
                <span className="text-sm">0832-2865611, 0832-2865612</span>
              </div>
              <div className="flex items-center space-x-2 text-white/80">
                <Mail className="h-4 w-4" />
                <span className="text-sm">qualityexportsgoa@gmail.com</span>
              </div>
              <div className="flex items-start space-x-2 text-white/80">
                <MapPin className="h-4 w-4 mt-0.5" />
                <span className="text-sm">
                  Cuncolim Industrial Estate, Cuncolim Industrial Estate, <br />
                  Goa 403703
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 mt-8 pt-6 text-center">
          <p className="text-white/70 text-sm">
            © 2024 Royal Crunch. All rights reserved. Made with ❤️ for food lovers!
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
