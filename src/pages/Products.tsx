import { Star, Crown, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Link, useNavigate } from 'react-router-dom';
import frenchFries from '@/assets/french-fries-3d.jpg';
import alooTikki from '@/assets/aloo-tikki-3d.jpg';
import veggiePatty from '@/assets/veggie-patty-3d.jpg';
import hashBrown from '@/assets/hash-brown-3d.jpg';
import chilliBites from '@/assets/chilli-bites-3d.jpg';
import veggieNuggets from '@/assets/veggie-nuggets-3d.jpg';
import potatoCheeseShots from '@/assets/potato-cheese-shots-3d.jpg';

const Products = () => {
  const navigate = useNavigate();
  const products = [
    {
      id: 1,
      name: 'French Fries (Straight Cut)',
      description: 'Golden crispy fries with perfect seasoning - 7mm & 9mm cuts',
      image: frenchFries,
      price: '₹149 - ₹299',
      weight: '1kg / 2.5kg',
      specifications: '7mm & 9mm cuts',
      rating: 4.8,
      isPopular: true,
      gradient: 'from-primary to-royal-gold'
    },
    {
      id: 2,
      name: 'Aloo Tikki',
      description: 'Traditional potato patties with authentic spices',
      image: alooTikki,
      price: '₹199 - ₹349',
      weight: '600g / 1.2kg',
      specifications: 'Premium Quality',
      rating: 4.9,
      isPopular: true,
      gradient: 'from-fiery-orange to-secondary'
    },
    {
      id: 3,
      name: 'Veggie Burger Patty',
      description: 'Delicious vegetable patties perfect for burgers',
      image: veggiePatty,
      price: '₹179 - ₹299',
      weight: '500g / 1.5kg',
      specifications: 'Premium Recipe',
      rating: 4.7,
      isPopular: false,
      gradient: 'from-accent to-primary'
    },
    {
      id: 4,
      name: 'Hash Brown Premium (Rectangle)',
      description: 'Crispy shredded potato perfection in rectangular shape',
      image: hashBrown,
      price: '₹159 - ₹399',
      weight: '600g / 2.5kg',
      specifications: 'Rectangle Shape',
      rating: 4.6,
      isPopular: false,
      gradient: 'from-royal-gold to-fiery-orange'
    },
    {
      id: 5,
      name: 'Veggie Nuggets',
      description: 'Crunchy vegetable nuggets for snack lovers',
      image: veggieNuggets,
      price: '₹169 - ₹289',
      weight: '500g / 1.5kg',
      specifications: 'Bite-sized Perfection',
      rating: 4.8,
      isPopular: true,
      gradient: 'from-secondary to-gradient-pink'
    },
    {
      id: 6,
      name: 'Potato Cheese Shots',
      description: 'Crispy potato bites filled with melted cheese',
      image: potatoCheeseShots,
      price: '₹189 - ₹319',
      weight: '500g / 1.5kg',
      specifications: 'Cheese Filled',
      rating: 4.7,
      isPopular: false,
      gradient: 'from-primary to-fiery-orange'
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-12 px-4 bg-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="funky-blob w-48 h-48 top-10 left-10"></div>
          <div className="funky-blob w-32 h-32 top-20 right-20"></div>
          <div className="funky-blob w-40 h-40 bottom-10 right-1/4"></div>
        </div>

        <div className="container mx-auto max-w-6xl text-center relative z-10">
          <Crown className="h-12 w-12 text-primary mx-auto mb-4 animate-pulse" />
          <h1 className="text-4xl md:text-5xl font-black text-gray-800 mb-4 leading-tight font-display">
            Our Royal
            <br />
            <span className="text-primary">PRODUCTS</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our premium collection of frozen delights - each one crafted to bring royal taste to your table
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 px-4 bg-gradient-to-b from-background to-muted/30">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <Link key={product.id} to={`/products/${product.id}`} className="group">
                <Card className="group relative overflow-hidden cursor-pointer transition-transform duration-300 hover:scale-105">
                {/* Popular Badge */}
                {product.isPopular && (
                  <div className="absolute top-4 left-4 z-10">
                    <Badge className="bg-secondary text-white font-bold">
                      <Star className="h-3 w-3 mr-1" />
                      Popular
                    </Badge>
                  </div>
                )}

                {/* Product Image */}
                <div className="relative h-64 overflow-hidden bg-white">
                  <div className="absolute inset-4 border border-card-image-border rounded-lg overflow-hidden">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500 bg-white"
                    />
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-xl font-black mb-1 group-hover:text-primary transition-colors font-display">
                        {product.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {product.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 mb-4">
                    <div className="text-sm text-muted-foreground">
                      {product.weight}
                    </div>
                    {product.specifications && (
                      <div className="text-xs bg-primary/20 text-primary px-2 py-1 rounded-full">
                        {product.specifications}
                      </div>
                    )}
                  </div>
                </div>

                {/* Funky Decorative Elements */}
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-full opacity-60 group-hover:opacity-100 transition-opacity"></div>
                <div className="absolute -bottom-1 -left-1 w-6 h-6 bg-gradient-to-br from-fiery-orange to-royal-gold rounded-full opacity-40 group-hover:opacity-80 transition-opacity"></div>
              </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-accent via-primary to-royal-gold relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="funky-blob w-40 h-40 top-10 right-10"></div>
          <div className="funky-blob w-24 h-24 bottom-10 left-10"></div>
        </div>

        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <Sparkles className="h-12 w-12 text-white mx-auto mb-6 animate-pulse" />
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 font-display">
            Can't Find What You're Looking For?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Get in touch with us and we'll help you find the perfect Royal Crunch products for your needs
          </p>
          <Button 
            onClick={() => navigate('/contact')}
            className="text-xl px-12 py-6 bg-white text-gray-900 hover:bg-gray-100 font-semibold"
          >
            Contact Us
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Products;