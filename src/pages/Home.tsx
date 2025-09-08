import { ArrowRight, Crown, Sparkles, Zap, Heart, AlarmClock, Leaf, Star, ChefHat, Shield, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import heroBackground from '@/assets/hero-background.jpg';
import frenchFries from '@/assets/french-fries-3d.jpg';
import alooTikki from '@/assets/aloo-tikki-3d.jpg';
import veggieNuggets from '@/assets/veggie-nuggets-3d.jpg';
import perfectOccasionFood from '@/assets/perfect-occasion-food.jpg';

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section 
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: `url(${heroBackground})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Black Overlay */}
        <div className="absolute inset-0 bg-black/80"></div>
        
        {/* Floating Elements */}
        <div className="absolute inset-0">
          <div className="funky-blob w-48 h-48 top-20 left-10"></div>
          <div className="funky-blob w-32 h-32 top-40 right-20"></div>
          <div className="funky-blob w-60 h-60 bottom-20 left-1/4"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
          {/* Trust Badge */}
          <div className="mb-6 animate-fade-in">
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-6 py-2 border border-white/20">
              <Star className="h-4 w-4 text-royal-gold fill-current" />
              <span className="text-white/90 text-sm font-semibold">Trusted by 50,000+ families across India</span>
              <Star className="h-4 w-4 text-royal-gold fill-current" />
            </div>
          </div>

          <div className="mb-6">
            <Crown className="h-16 w-16 text-royal-gold mx-auto mb-4 animate-pulse" />
            <h1 className="text-6xl md:text-8xl font-black text-white mb-4 leading-none font-display">
              ROYAL
              <br />
              <span className="funky-heading text-primary">CRUNCH</span>
            </h1>
            <p className="text-2xl md:text-3xl font-bold text-white/90 mb-2">
              The Taste of India
            </p>
          </div>

          <div className="space-y-4 mb-8">
            <h2 className="text-4xl md:text-6xl font-black text-white leading-tight font-display">
              Fresh From Your
              <br />
              <span className="funky-heading">FREEZER</span>
            </h2>
            <p className="text-xl md:text-2xl font-bold text-royal-gold">
              Restaurant-Style Flavor At Home
            </p>
            
            {/* Key Benefits */}
            <div className="flex flex-wrap justify-center gap-4 mt-6">
              <div className="flex items-center space-x-2 bg-black/20 backdrop-blur-sm rounded-full px-4 py-2">
                <AlarmClock className="h-5 w-5 text-royal-gold" />
                <span className="text-white text-sm font-semibold">Ready in 3 mins</span>
              </div>
              <div className="flex items-center space-x-2 bg-black/20 backdrop-blur-sm rounded-full px-4 py-2">
                <Leaf className="h-5 w-5 text-accent" />
                <span className="text-white text-sm font-semibold">100% Vegetarian</span>
              </div>
              <div className="flex items-center space-x-2 bg-black/20 backdrop-blur-sm rounded-full px-4 py-2">
                <ChefHat className="h-5 w-5 text-secondary" />
                <span className="text-white text-sm font-semibold">Restaurant Quality</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Link to="/products">
              <Button className="text-xl px-12 py-6 bg-white text-black hover:bg-white/90 font-bold shadow-2xl group relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                <Sparkles className="mr-2 h-6 w-6 group-hover:animate-spin text-primary" />
                Explore Our Products
                <ArrowRight className="ml-2 h-6 w-6 group-hover:translate-x-1 transition-transform text-primary" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Enhanced Floating Food Images with Hover Effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="group cursor-pointer pointer-events-auto">
            <img 
              src={frenchFries} 
              alt="French Fries" 
              className="absolute w-32 h-24 object-cover rounded-2xl top-1/4 left-4 opacity-80 hover:opacity-100 hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-2xl"
            />
            <div className="absolute top-1/4 left-4 w-32 h-24 rounded-2xl bg-black/40 opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <span className="text-white text-xs font-bold">French Fries</span>
            </div>
          </div>
          
          <div className="group cursor-pointer pointer-events-auto">
            <img 
              src={alooTikki} 
              alt="Aloo Tikki" 
              className="absolute w-28 h-20 object-cover rounded-2xl top-1/3 right-4 opacity-80 hover:opacity-100 hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-2xl"
            />
            <div className="absolute top-1/3 right-4 w-28 h-20 rounded-2xl bg-black/40 opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <span className="text-white text-xs font-bold">Aloo Tikki</span>
            </div>
          </div>
          
          <div className="group cursor-pointer pointer-events-auto">
            <img 
              src={veggieNuggets} 
              alt="Veggie Nuggets" 
              className="absolute w-36 h-28 object-cover rounded-2xl bottom-1/4 right-4 opacity-80 hover:opacity-100 hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-2xl"
            />
            <div className="absolute bottom-1/4 right-4 w-36 h-28 rounded-2xl bg-black/40 opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <span className="text-white text-xs font-bold">Veggie Nuggets</span>
            </div>
          </div>
        </div>
      </section>

      {/* Restaurant-Style Flavor Section */}
      <section className="py-20 px-4 bg-white relative overflow-hidden">
        {/* Floating Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="funky-blob w-40 h-40 top-20 left-10"></div>
          <div className="funky-blob w-32 h-32 bottom-20 right-20"></div>
          <div className="funky-blob w-48 h-48 top-10 right-1/4"></div>
        </div>

        <div className="container mx-auto max-w-7xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className="text-black">
              <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight font-display">
                Restaurant-Style
                <br />
                <span className="text-primary drop-shadow-lg">Flavor At Home</span>
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-lg">
                We're passionate about bringing you the delicious crunch and satisfying taste you crave. 
                From classic fries to flavorful samosas, Royal Crunch delivers the perfect combination of 
                convenience and quality.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/products">
                  <Button className="funky-button bg-primary text-white hover:bg-primary/90 text-lg px-8 py-4">
                    <Crown className="mr-2 h-5 w-5" />
                    EXPLORE OUR PRODUCTS
                  </Button>
                </Link>
              </div>
            </div>

            {/* French Fries Image */}
            <div className="relative">
              <div className="relative z-10">
                <img 
                  src={frenchFries} 
                  alt="Golden French Fries" 
                  className="w-full h-96 object-cover rounded-3xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500"
                />
              </div>
              {/* Decorative Elements */}
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br from-secondary to-white rounded-full opacity-30"></div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-br from-white to-primary rounded-full opacity-20"></div>
              <div className="absolute top-1/2 -left-12 w-16 h-16 bg-white rounded-full opacity-40"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Perfect For Every Occasion Section */}
      <section className="py-20 px-4 bg-white relative overflow-hidden">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Food Image */}
            <div className="relative order-2 lg:order-1">
              <div className="relative z-10">
                <img 
                  src={perfectOccasionFood} 
                  alt="Perfect Food Presentation" 
                  className="w-full h-96 object-cover rounded-3xl shadow-2xl"
                />
              </div>
              {/* Decorative Elements */}
              <div className="absolute -top-4 -left-4 w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-full opacity-10"></div>
              <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-gradient-to-br from-fiery-orange to-royal-gold rounded-full opacity-10"></div>
            </div>

            {/* Content */}
            <div className="order-1 lg:order-2">
              <h2 className="text-4xl md:text-5xl funky-heading font-black mb-8 font-display">
                Perfect For Every
                <br />
                <span className="text-primary">Occasion</span>
              </h2>

              <div className="space-y-8">
                {/* Home Cooks */}
                <div>
                  <h3 className="text-2xl font-black mb-3 text-secondary">Home Cooks:</h3>
                  <p className="text-lg text-black/70 leading-relaxed">
                    Simple, delicious meals and snacks the whole family will love. 
                    Restaurant-quality flavor in the comfort of your own kitchen.
                  </p>
                </div>

                {/* HoReCa */}
                <div>
                  <h3 className="text-2xl font-black mb-3 text-accent">HoReCa:</h3>
                  <p className="text-lg text-black/70 leading-relaxed">
                    Impress your customers with consistent quality and delicious, 
                    Indian-inspired flavors. Save time and resources with Royal Crunch.
                  </p>
                </div>
              </div>

              {/* CTA Button */}
              <div className="mt-8">
                <Link to="/products">
                  <Button className="funky-button">
                    <Crown className="mr-2 h-5 w-5" />
                    View Products
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Easy to Make Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-gray-900 via-black to-gray-900 relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-48 h-48 bg-accent/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-secondary/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
        </div>
        
        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-white mb-20 leading-tight tracking-wider font-display">
              EASY TO MAKE AND SIMPLY FUN!
            </h2>
            
            {/* Modern Card Layout */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {/* Ready in Minutes */}
              <div className="group">
                <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-2xl p-8 hover:border-primary/50 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-primary/20">
                  <div className="flex flex-col items-center text-center">
                    <div className="relative mb-6">
                      <div className="w-20 h-20 bg-gradient-to-br from-primary to-primary/80 rounded-2xl flex items-center justify-center transform rotate-12 group-hover:rotate-0 transition-transform duration-300">
                        <AlarmClock className="h-10 w-10 text-white" strokeWidth={2.5} />
                      </div>
                      <div className="absolute -top-2 -right-2 w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                        <span className="text-white font-black text-sm">3</span>
                      </div>
                    </div>
                    <h3 className="text-xl font-black text-white mb-2">READY IN</h3>
                    <h3 className="text-xl font-black text-primary">MINUTES</h3>
                    <div className="w-16 h-1 bg-gradient-to-r from-primary to-transparent rounded-full mt-4"></div>
                  </div>
                </div>
              </div>

              {/* 100% Veg */}
              <div className="group">
                <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-2xl p-8 hover:border-accent/50 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-accent/20">
                  <div className="flex flex-col items-center text-center">
                    <div className="relative mb-6">
                      <div className="w-20 h-20 bg-gradient-to-br from-accent to-accent/80 rounded-2xl flex items-center justify-center transform rotate-12 group-hover:rotate-0 transition-transform duration-300">
                        <div className="flex items-center">
                          <Leaf className="h-5 w-5 text-white" strokeWidth={2.5} fill="currentColor" />
                          <Leaf className="h-5 w-5 text-white ml-1" strokeWidth={2.5} fill="currentColor" />
                        </div>
                      </div>
                    </div>
                    <h3 className="text-xl font-black text-white mb-2">100%</h3>
                    <h3 className="text-xl font-black text-accent">VEGETARIAN</h3>
                    <div className="w-16 h-1 bg-gradient-to-r from-accent to-transparent rounded-full mt-4"></div>
                  </div>
                </div>
              </div>

              {/* No Preservatives */}
              <div className="group">
                <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-2xl p-8 hover:border-secondary/50 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-secondary/20">
                  <div className="flex flex-col items-center text-center">
                    <div className="relative mb-6">
                      <div className="w-20 h-20 bg-gradient-to-br from-secondary to-secondary/80 rounded-2xl flex items-center justify-center transform rotate-12 group-hover:rotate-0 transition-transform duration-300">
                        <div className="relative">
                          <Shield className="h-10 w-10 text-white" strokeWidth={2.5} />
                          <div className="absolute inset-0 flex items-center justify-center">
                            <X className="h-6 w-6 text-white" strokeWidth={3} />
                          </div>
                        </div>
                      </div>
                    </div>
                    <h3 className="text-xl font-black text-white mb-2">NO ADDED</h3>
                    <h3 className="text-xl font-black text-secondary">PRESERVATIVES</h3>
                    <div className="w-16 h-1 bg-gradient-to-r from-secondary to-transparent rounded-full mt-4"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="funky-blob w-48 h-48 top-10 right-10 opacity-10"></div>
          <div className="funky-blob w-32 h-32 bottom-10 left-10 opacity-10"></div>
        </div>

        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-black text-black mb-6 leading-tight font-display">
            Ready to Experience the
            <br />
            <span className="text-primary">Royal Taste?</span>
          </h2>
          <p className="text-xl text-black/80 mb-8 max-w-2xl mx-auto">
            Discover our complete range of premium frozen foods and bring restaurant-style flavors to your home
          </p>
          <Link to="/products">
            <Button className="funky-button text-xl px-12 py-6 bg-primary text-white hover:bg-primary/90">
              <Crown className="mr-2 h-6 w-6" />
              View All Products
              <ArrowRight className="ml-2 h-6 w-6" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;