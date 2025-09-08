import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import royalCrunchLogo from '@/assets/royal-crunch-logo.png';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black border-b border-gray-800">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="relative">
              <img 
                src={royalCrunchLogo} 
                alt="Royal Crunch Logo" 
                className="h-10 w-10 object-contain group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-black text-primary tracking-wider font-display">ROYAL CRUNCH</h1>
              <p className="text-xs text-gray-400 -mt-1 font-medium">The Taste of India</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-2">
            {navItems.map((item) => (
              <Link key={item.path} to={item.path}>
                <div
                  className={`px-6 py-2 rounded-lg font-bold text-sm uppercase tracking-wide transition-all duration-300 ${
                    isActive(item.path)
                      ? 'bg-primary text-black shadow-lg transform scale-105'
                      : 'text-white hover:text-primary hover:bg-gray-800'
                  }`}
                >
                  {item.name}
                </div>
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden text-white hover:text-primary hover:bg-gray-800"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-gray-800 bg-black">
            <div className="flex flex-col space-y-2">
              {navItems.map((item) => (
                <Link key={item.path} to={item.path} onClick={() => setIsOpen(false)}>
                  <div
                    className={`w-full px-4 py-3 rounded-lg font-bold text-sm uppercase tracking-wide transition-all duration-300 ${
                      isActive(item.path)
                        ? 'bg-primary text-black'
                        : 'text-white hover:text-primary hover:bg-gray-800'
                    }`}
                  >
                    {item.name}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;