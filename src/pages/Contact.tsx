import { Phone, Mail, MapPin } from "lucide-react";
import heroBackground from "@/assets/hero-background.jpg";
import contactUsImage from "@/assets/contact-us.png";

const Contact = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        className="relative h-96 flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBackground})` }}
      >
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10">
          <h1 className="text-6xl md:text-7xl font-bold text-white text-center">
            CONTACT US
          </h1>
        </div>
      </section>

      {/* Info + Image */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <Mail className="h-6 w-6 text-orange-500 mt-1" />
              <div>
                <h3 className="font-bold text-gray-800">Email:</h3>
                <p className="text-gray-600">qualityexportsgoa@gmail.com</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <Phone className="h-6 w-6 text-orange-500 mt-1" />
              <div>
                <h3 className="font-bold text-gray-800">Phone:</h3>
                <p className="text-gray-600">0832-2865611, 0832-2865612</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <MapPin className="h-6 w-6 text-orange-500 mt-1" />
              <div>
                <h3 className="font-bold text-gray-800">Address:</h3>
                <p className="text-gray-600">
                  Cuncolim Industrial Estate, Cuncolim Industrial Estate,
                  <br />
                  Goa 403703
                </p>
              </div>
            </div>
          </div>

          {/* Image Card */}
          <div className="relative w-full h-80 rounded-lg overflow-hidden shadow-lg">
            <img
              src={contactUsImage}
              alt="Contact Us"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/20" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
