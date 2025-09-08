import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, Star, Crown, Sparkles, Clock, Flame, Leaf } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import frenchFries from '@/assets/french-fries-3d.jpg';
import alooTikki from '@/assets/aloo-tikki-3d.jpg';
import veggiePatty from '@/assets/veggie-patty-3d.jpg';
import hashBrown from '@/assets/hash-brown-3d.jpg';
import chilliBites from '@/assets/chilli-bites-3d.jpg';
import veggieNuggets from '@/assets/veggie-nuggets-3d.jpg';
import potatoCheeseShots from '@/assets/potato-cheese-shots-3d.jpg';

const ProductDetail = () => {
  const { id } = useParams();

  const products = [
    {
      id: 1,
      name: 'French Fries (Straight Cut)',
      description: 'Golden crispy fries with perfect seasoning - 7mm & 9mm cuts',
      detailedDescription: 'Our premium French fries are made from carefully selected potatoes, cut to perfection in both 7mm and 9mm sizes and pre-seasoned with our special blend of spices. These straight-cut fries deliver a satisfying crunch on the outside while remaining fluffy on the inside. Perfect for snacking or as a side dish.',
      image: frenchFries,
      price: '₹149 - ₹299',
      weight: '1kg / 2.5kg',
      rating: 4.8,
      isPopular: true,
      gradient: 'from-primary to-royal-gold',
      cookingTime: '8-10 minutes',
      servings: '4-6 people',
      spiceLevel: 'Mild',
      specifications: '7mm & 9mm cuts available',
      ingredients: ['Premium Potatoes', 'Vegetable Oil', 'Salt', 'Spice Mix', 'Natural Flavors'],
      nutritionPer100g: {
        calories: '165',
        protein: '2.3g',
        carbs: '21g',
        fat: '8.5g',
        fiber: '2.1g'
      }
    },
    {
      id: 2,
      name: 'Aloo Tikki',
      description: 'Traditional potato patties with authentic spices',
      detailedDescription: 'Authentic Indian-style potato patties made with boiled potatoes, aromatic spices, and traditional recipes passed down through generations. Each tikki is perfectly spiced and shaped, ready to deliver that nostalgic taste of street-side flavors.',
      image: alooTikki,
      price: '₹199 - ₹349',
      weight: '600g / 1.2kg',
      rating: 4.9,
      isPopular: true,
      gradient: 'from-fiery-orange to-secondary',
      cookingTime: '6-8 minutes',
      servings: '6-8 pieces',
      spiceLevel: 'Medium',
      specifications: 'Premium Quality',
      ingredients: ['Potatoes', 'Onions', 'Green Chillies', 'Ginger', 'Coriander', 'Garam Masala', 'Cumin'],
      nutritionPer100g: {
        calories: '180',
        protein: '3.2g',
        carbs: '28g',
        fat: '6.8g',
        fiber: '3.5g'
      }
    },
    {
      id: 3,
      name: 'Veggie Burger Patty',
      description: 'Delicious vegetable patties perfect for burgers',
      detailedDescription: "Wholesome vegetable patties packed with fresh vegetables, lentils, and aromatic spices. These patties are perfect for creating gourmet burgers at home, offering a healthy and delicious alternative that doesn't compromise on taste.",
      image: veggiePatty,
      price: '₹179 - ₹299',
      weight: '500g / 1.5kg',
      rating: 4.7,
      isPopular: false,
      gradient: 'from-accent to-primary',
      cookingTime: '5-7 minutes',
      servings: '8-10 patties',
      spiceLevel: 'Mild',
      specifications: 'Premium Recipe',
      ingredients: ['Mixed Vegetables', 'Lentils', 'Onions', 'Herbs', 'Spices', 'Breadcrumbs'],
      nutritionPer100g: {
        calories: '155',
        protein: '8.2g',
        carbs: '18g',
        fat: '5.5g',
        fiber: '4.8g'
      }
    },
    {
      id: 4,
      name: 'Hash Brown Premium (Rectangle)',
      description: 'Crispy shredded potato perfection in rectangular shape',
      detailedDescription: 'Golden crispy hash browns made from premium shredded potatoes, perfectly seasoned and shaped into convenient rectangular portions. These hash browns offer a delightful crispy exterior with a fluffy interior, perfect for breakfast or any time of day.',
      image: hashBrown,
      price: '₹159 - ₹399',
      weight: '600g / 2.5kg',
      rating: 4.6,
      isPopular: false,
      gradient: 'from-royal-gold to-fiery-orange',
      cookingTime: '7-9 minutes',
      servings: '6-8 pieces',
      spiceLevel: 'Mild',
      specifications: 'Rectangle Shape',
      ingredients: ['Shredded Potatoes', 'Onions', 'Salt', 'Black Pepper', 'Herbs'],
      nutritionPer100g: {
        calories: '170',
        protein: '2.8g',
        carbs: '23g',
        fat: '7.2g',
        fiber: '2.3g'
      }
    },
    {
      id: 5,
      name: 'Veggie Nuggets',
      description: 'Crunchy vegetable nuggets for snack lovers',
      detailedDescription: 'Perfectly seasoned vegetable nuggets with a golden crispy coating and tender vegetable filling. Made with a medley of fresh vegetables and aromatic spices, these nuggets are a healthy and delicious snacking option.',
      image: veggieNuggets,
      price: '₹169 - ₹289',
      weight: '500g / 1.5kg',
      rating: 4.8,
      isPopular: true,
      gradient: 'from-secondary to-gradient-pink',
      cookingTime: '5-7 minutes',
      servings: '12-15 pieces',
      spiceLevel: 'Mild',
      specifications: 'Bite-sized Perfection',
      ingredients: ['Mixed Vegetables', 'Corn', 'Peas', 'Carrots', 'Spices', 'Breadcrumb Coating'],
      nutritionPer100g: {
        calories: '160',
        protein: '6.5g',
        carbs: '19g',
        fat: '6.2g',
        fiber: '3.8g'
      }
    },
    {
      id: 6,
      name: 'Potato Cheese Shots',
      description: 'Crispy potato bites filled with melted cheese',
      detailedDescription: 'Delicious bite-sized potato shots with a crispy golden exterior and gooey melted cheese center. These irresistible snacks combine the comfort of potatoes with the indulgence of cheese, making them perfect for parties or casual snacking.',
      image: potatoCheeseShots,
      price: '₹189 - ₹319',
      weight: '500g / 1.5kg',
      rating: 4.7,
      isPopular: false,
      gradient: 'from-primary to-fiery-orange',
      cookingTime: '6-8 minutes',
      servings: '10-12 pieces',
      spiceLevel: 'Mild',
      specifications: 'Cheese Filled',
      ingredients: ['Potatoes', 'Cheese', 'Corn Starch', 'Spices', 'Breadcrumb Coating'],
      nutritionPer100g: {
        calories: '185',
        protein: '7.2g',
        carbs: '22g',
        fat: '8.5g',
        fiber: '2.8g'
      }
    }
  ];

  const product = products.find(p => p.id === parseInt(id || ''));

  if (!product) {
    return <Navigate to="/products" replace />;
  }

  const getSpiceLevelIcon = (level: string) => {
    switch (level) {
      case 'Mild': return <Leaf className="h-4 w-4 text-accent" />;
      case 'Medium': return <Flame className="h-4 w-4 text-fiery-orange" />;
      case 'Spicy': return <Flame className="h-4 w-4 text-secondary" />;
      default: return <Leaf className="h-4 w-4 text-accent" />;
    }
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Back Button */}
      <div className="container mx-auto px-4 py-6">
        <Link to="/products">
          <Button variant="outline" className="mb-6 group">
            <ArrowLeft className="h-4 w-4 mr-2 group-hover:-translate-x-1 transition-transform" />
            Back to Products
          </Button>
        </Link>
      </div>

      {/* Product Detail Section */}
      <section className="py-12 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Product Image */}
            <div className="relative">
              <div className={`absolute inset-0 bg-gradient-to-br ${product.gradient} opacity-20 rounded-3xl`}></div>
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-96 lg:h-[500px] object-cover rounded-3xl shadow-2xl relative z-10"
              />
              {/* Floating decorative elements */}
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full opacity-40"></div>
              <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-gradient-to-br from-fiery-orange to-royal-gold rounded-full opacity-60"></div>
            </div>

            {/* Product Information */}
            <div className="space-y-6">
              {/* Header */}
              <div>
                {product.isPopular && (
                  <Badge className="bg-secondary text-white font-bold mb-4">
                    <Star className="h-3 w-3 mr-1" />
                    Popular Choice
                  </Badge>
                )}
                <h1 className="text-4xl md:text-5xl funky-heading font-black mb-4">
                  {product.name}
                </h1>
                <p className="text-xl text-muted-foreground mb-4">
                  {product.description}
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {product.detailedDescription}
                </p>
              </div>


              {/* Quick Info Cards */}
              <div className="grid grid-cols-3 gap-4">
                <Card className="p-4 text-center">
                  <Clock className="h-6 w-6 text-primary mx-auto mb-2" />
                  <div className="text-sm font-bold">{product.cookingTime}</div>
                  <div className="text-xs text-muted-foreground">Cooking Time</div>
                </Card>
                <Card className="p-4 text-center">
                  <Crown className="h-6 w-6 text-royal-gold mx-auto mb-2" />
                  <div className="text-sm font-bold">{product.servings}</div>
                  <div className="text-xs text-muted-foreground">Servings</div>
                </Card>
                <Card className="p-4 text-center">
                  {getSpiceLevelIcon(product.spiceLevel)}
                  <div className="text-sm font-bold mt-2">{product.spiceLevel}</div>
                  <div className="text-xs text-muted-foreground">Spice Level</div>
                </Card>
              </div>

              {/* Specifications */}
              {product.specifications && (
                <Card className="p-6">
                  <h3 className="text-xl font-black mb-4 funky-text">Product Specifications</h3>
                  <div className="bg-primary/10 text-primary px-4 py-3 rounded-lg font-bold text-center">
                    {product.specifications}
                  </div>
                </Card>
              )}

            </div>
          </div>
        </div>
      </section>

      {/* Related Products CTA */}
      <section className="py-20 px-4 bg-gradient-to-r from-primary via-royal-gold to-fiery-orange relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="funky-blob w-40 h-40 top-10 right-10"></div>
          <div className="funky-blob w-24 h-24 bottom-10 left-10"></div>
        </div>

        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <Sparkles className="h-12 w-12 text-white mx-auto mb-6 animate-pulse" />
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
            Explore More Royal Flavors
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Discover our complete range of premium frozen foods and create your own royal feast
          </p>
          <Link to="/products">
            <Button className="funky-button text-xl px-12 py-6 bg-white text-primary hover:bg-white/90">
              <Crown className="mr-2 h-6 w-6" />
              View All Products
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default ProductDetail;