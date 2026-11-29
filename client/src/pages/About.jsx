import { motion } from "framer-motion";
import { FaRocket, FaUsers, FaLightbulb, FaShieldAlt, FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";
import Container from "../components/Container";

const FeatureCard = ({ icon: Icon, title, description, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.5 }}
    className="bg-white border border-gray-200 p-6 rounded-2xl hover:border-black hover:shadow-lg transition-all duration-300 group text-center"
  >
    <div className="w-12 h-12 bg-gray-100 group-hover:bg-black text-gray-900 group-hover:text-white rounded-xl mx-auto flex items-center justify-center mb-4 transition-colors duration-300">
      <Icon className="w-5 h-5" />
    </div>
    <h3 className="text-base font-bold text-gray-900 mb-2">{title}</h3>
    <p className="text-sm text-gray-600 leading-relaxed">{description}</p>
  </motion.div>
);

const About = () => {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Container className="py-12 md:py-16">
        <div className="max-w-5xl mx-auto">
          
          {/* Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16 md:mb-20"
          >
            <span className="inline-block px-3.5 py-1 bg-gray-100 text-gray-900 text-xs font-semibold tracking-wider uppercase rounded-full mb-4">
              Our Journey
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold mb-4 tracking-tight text-gray-900 leading-tight">
              Redefining the <span className="underline decoration-2 underline-offset-8">Shopping Experience.</span>
            </h1>
            <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed font-normal">
              At Click2Buy, we are dedicated to bringing premium quality, modern innovation, and curated style directly to your doorstep.
            </p>
          </motion.div>

          {/* Mission & Vision Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-20">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-gray-50 border border-gray-200 p-8 rounded-2xl hover:border-gray-300 transition-colors"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-1.5 h-6 bg-black rounded-full" />
                <h2 className="text-xl font-bold text-gray-900">Our Mission</h2>
              </div>
              <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                To empower individuals through seamless access to premium products and reliable service. We strive to create a thoughtful shopping ecosystem that values customer trust and satisfaction above all else.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-black text-white p-8 rounded-2xl shadow-md"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-1.5 h-6 bg-white rounded-full" />
                <h2 className="text-xl font-bold text-white">Our Vision</h2>
              </div>
              <p className="text-sm md:text-base text-gray-300 leading-relaxed font-light">
                To become the most dependable and customer-centric digital retail brand, continuously inspiring modern lifestyles through innovation, sustainable practices, and quality design.
              </p>
            </motion.div>
          </div>

          {/* Core Values Section */}
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Values that Drive Us</h2>
            <p className="text-sm text-gray-500">The core standards behind every product and decision.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
            <FeatureCard
              icon={FaRocket}
              title="Innovation"
              description="Constantly pushing forward to deliver a smarter, faster shopping journey."
              delay={0.1}
            />
            <FeatureCard
              icon={FaUsers}
              title="Community"
              description="Building lasting relationships with our shoppers and trusted vendor partners."
              delay={0.2}
            />
            <FeatureCard
              icon={FaLightbulb}
              title="Quality"
              description="Carefully curating and vetting every collection for durability and modern style."
              delay={0.3}
            />
            <FeatureCard
              icon={FaShieldAlt}
              title="Trust & Security"
              description="Ensuring top-tier transaction security and transparent customer support."
              delay={0.4}
            />
          </div>

          {/* Clean Black & White Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center bg-gray-900 text-white py-12 px-6 md:px-12 rounded-3xl shadow-xl"
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-3">Join Our Growing Community</h2>
            <p className="text-gray-300 text-sm md:text-base mb-8 max-w-xl mx-auto leading-relaxed">
              Experience modern digital shopping built with care. Explore our curated collections and elevate your everyday lifestyle.
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 bg-white text-black hover:bg-gray-100 font-semibold text-sm px-8 py-3.5 rounded-full transition-all duration-300 shadow-md hover:scale-105 active:scale-95"
            >
              <span>Explore Products</span>
              <FaArrowRight className="w-3.5 h-3.5" />
            </Link>
          </motion.div>

        </div>
      </Container>
    </div>
  );
};

export default About;
