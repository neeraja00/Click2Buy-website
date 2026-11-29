import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "react-hot-toast";
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaPaperPlane } from "react-icons/fa";
import Container from "../components/Container";

const ContactCard = ({ icon: Icon, title, content, subContent, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 15 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.4 }}
    className="bg-white border border-gray-100 p-5 rounded-2xl text-center shadow-sm hover:shadow-md transition-all group"
  >
    <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl mx-auto flex items-center justify-center mb-2.5">
      <Icon className="w-4 h-4" />
    </div>
    <h3 className="text-sm font-bold text-gray-900 mb-1">{title}</h3>
    <div className="text-xs font-semibold text-gray-800 mb-0.5">{content}</div>
    {subContent && (
      <div className="text-[10px] text-gray-400 uppercase tracking-wider font-medium">
        {subContent}
      </div>
    )}
  </motion.div>
);

const Contact = () => {
  const [formData, setFormData] = useState({
    clientName: "",
    email: "",
    messages: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (!formData.clientName || !formData.email || !formData.messages) {
      toast.error("Please fill in all fields");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("http://localhost:8000/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        toast.success("Message sent successfully!");
        setFormData({ clientName: "", email: "", messages: "" });
      } else {
        toast.error(data.message || "Something went wrong");
      }
    } catch (error) {
      console.error("Error sending message:", error);
      toast.error("Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-gray-900">
      <Container className="py-10 md:py-14">
        <div className="max-w-6xl mx-auto">
          
          {/* Header Section matching reference image */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10"
          >
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900">
              Contact <span className="text-[#2563EB]">Us</span>
            </h1>
          </motion.div>

          {/* Main Layout Grid matching image */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Decreased Card Width for Small Cards */}
            <div className="lg:col-span-4 flex flex-col gap-4 max-w-sm mx-auto w-full">
              <ContactCard
                icon={FaEnvelope}
                title="Email Support"
                content="click2buy@support.com"
                subContent="EXPERT HELP IN 24H"
                delay={0.1}
              />
              <ContactCard
                icon={FaPhone}
                title="Direct Call"
                content="+91 98765 43210"
                subContent="MON - SAT, 9AM - 6PM"
                delay={0.2}
              />
              <ContactCard
                icon={FaMapMarkerAlt}
                title="Our Studio"
                content="Silicon Valley, Sector 4, Bangalore, KA - 560001"
                subContent="THE HEART OF INNOVATION"
                delay={0.3}
              />
            </div>

            {/* Right Column: Send an Inquiry Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-8 bg-white border border-gray-100 p-8 md:p-10 rounded-3xl shadow-xs"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-1.5 h-6 bg-[#2563EB] rounded-full"></div>
                <h2 className="text-xl font-bold text-gray-900">Send an Inquiry</h2>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-800">Full Name</label>
                    <input
                      type="text"
                      name="clientName"
                      value={formData.clientName}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all text-xs text-gray-900 placeholder:text-gray-400 font-medium"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-800">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all text-xs text-gray-900 placeholder:text-gray-400 font-medium"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-800">How can we assist you?</label>
                  <textarea
                    name="messages"
                    value={formData.messages}
                    onChange={handleChange}
                    placeholder="Share the details of your request..."
                    rows="4"
                    className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all text-xs text-gray-900 placeholder:text-gray-400 font-medium resize-none"
                  ></textarea>
                </div>

                <motion.button
                  whileHover={{ scale: 1.005 }}
                  whileTap={{ scale: 0.995 }}
                  disabled={loading}
                  className="w-full bg-[#2563EB] text-white font-semibold py-3.5 rounded-xl shadow-md shadow-blue-200 hover:bg-blue-700 transition-all flex items-center justify-center gap-2.5 disabled:opacity-50 text-sm mt-3"
                >
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <FaPaperPlane className="w-3.5 h-3.5" />
                    </>
                  )}
                </motion.button>
              </form>
            </motion.div>

          </div>
        </div>
      </Container>
    </div>
  );
};

export default Contact;
