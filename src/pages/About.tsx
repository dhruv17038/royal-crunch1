import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import heroBackground from "@/assets/hero-background.jpg";
import aboutUsImage from "@/assets/about-us.png"; // <-- NEW: your image

const About = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section 
        className="relative h-96 flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBackground})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/80 via-orange-400/80 to-red-400/80"></div>
        <div className="relative z-10">
          <h1 className="text-6xl md:text-7xl font-bold text-white text-center tracking-wider drop-shadow-lg">
            ABOUT US
          </h1>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-8">
                The Royal Crunch Story
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                For over 25 years, Quality Exports has been at the forefront of India's seafood export industry. Established with a vision to deliver the finest seafood to global markets, the company has grown under the dynamic leadership of its Managing Director, Mr. M.M. Ibrahim, into one of the country's leading exporters with a turnover exceeding ₹500 crores.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                At the heart of our success is our flagship seafood brand, Sea Island, a name synonymous with quality, trust, and freshness. Today, Sea Island products reach customers across Asia and Europe, where they are valued for their superior taste, international processing standards, and sustainable sourcing practices.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                But our journey doesn't stop at seafood. With a forward-looking approach and a passion for innovation, Quality Exports is diversifying into new industries. We are expanding into hospitality, and more significantly, into the french fries and ready-to-eat sector. Our new brand, Royal Crunch, marks this exciting step, with the establishment of Goa's first French fries manufacturing unit. Equipped with advanced technology and a commitment to excellence, Royal Crunch is set to redefine the frozen food experience in India and abroad.
              </p>
            </div>
            <div>
              <h3 className="text-3xl font-bold text-orange-500 mb-6">
                The Difference
              </h3>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                India is a land of culinary delights, where fresh produce and bold flavors come together in perfect harmony. We're proud to showcase this India tradition in every Royal Crunch product. From the perfect crunch of our fries to the savory goodness of our samosas, we're committed to bringing you an authentic Indian-inspired experience.
              </p>
              <h3 className="text-3xl font-bold text-orange-500 mb-6">
                Quality You Can Taste
              </h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                We never compromise on quality. Our ingredients are carefully selected and our production methods ensure that the freshness and flavor are preserved in every bite. Whether you're a seasoned chef or a busy home cook, Royal Crunch delivers the taste and consistency you deserve.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Promise Section */}
      <section className="relative py-20 px-4 bg-gray-900">
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900"></div>
        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Image Card using about-us.png */}
            <div className="flex justify-center">
              <div className="relative w-full h-80 rounded-lg overflow-hidden shadow-lg">
                <img
                  src={aboutUsImage}
                  alt="Royal Crunch"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                {/* Optional: keep for text/readability; remove if you want no tint */}
                <div className="absolute inset-0 bg-black/20" />
              </div>
            </div>

            {/* Text Content */}
            <div className="text-center md:text-left">
              <h2 className="text-5xl font-bold text-white mb-8">
                The Royal Crunch Promise
              </h2>
              <p className="text-xl text-gray-200 leading-relaxed mb-10">
                We're committed to delivering restaurant-quality flavor with the ease and convenience you need. Discover the best of India in every bite.
              </p>
              <Button 
                onClick={() => navigate('/products')}
                className="bg-white hover:bg-gray-100 text-gray-900 text-lg px-8 py-6 rounded-lg font-semibold tracking-wide"
              >
                EXPLORE OUR PRODUCTS
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-orange-400 to-orange-500">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <div className="text-white text-4xl">✨</div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Can't Find What You're Looking For?
          </h2>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Get in touch with us and we'll help you find the perfect Royal Crunch products for your needs
          </p>
        </div>
      </section>
    </div>
  );
};

export default About;
