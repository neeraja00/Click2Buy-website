import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "react-hot-toast";
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaPaperPlane } from "react-icons/fa";
import Container from "../components/Container";

const ContactCard = ({ icon: Icon, title, content, subContent, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.3 }}
    className="bg-white border border-gray-200 p-3.5 rounded-2xl text-center shadow-xs hover:border-black transition-all group"
  >
    <div className="w-8 h-8 bg-gray-100 text-black group-hover:bg-black group-hover:text-white rounded-xl mx-auto flex items-center justify-center mb-1.5 transition-colors duration-200">
      <Icon className="w-3.5 h-3.5" />
    </div>
    <h3 className="text-xs font-bold text-gray-900 mb-0.5">{title}</h3>
    <div className="text-[11px] font-medium text-gray-800 mb-0.5 truncate">{content}</div>
    {subContent && (
      <div className="text-[9px] text-gray-400 uppercase tracking-wider font-semibold">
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
    <div className="bg-white text-gray-900 min-h-[calc(100vh-80px)] flex flex-col justify-center">
      <Container className="py-4 md:py-6">
        <div className="max-w-5xl mx-auto w-full">
          
          {/* Header Section: Compact title with zero excessive vertical margin */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-center mb-4 md:mb-5"
          >
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900">
              Contact <span className="underline decoration-2 underline-offset-4">Us</span>
            </h1>
          </motion.div>

          {/* Main Layout Grid: Compact to fit inside single 100vh viewport */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            
            {/* Left Column: 3 Contact Cards stacked tightly */}
            <div className="lg:col-span-4 flex flex-col justify-between gap-2.5 max-w-xs mx-auto w-full">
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
                delay={0.15}
              />
              <ContactCard
                icon={FaMapMarkerAlt}
                title="Our Studio"
                content="Silicon Valley, Sector 4, Bangalore"
                subContent="THE HEART OF INNOVATION"
                delay={0.2}
              />
            </div>

            {/* Right Column: Send an Inquiry Form in Black & White Theme */}
            <motion.div
              initial={{ opacity: 0, x: 15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="lg:col-span-8 bg-white border border-gray-200 p-5 md:p-6 rounded-2xl shadow-xs flex flex-col justify-between"
            >
              <div className="flex items-center gap-2.5 mb-3.5">
                <div className="w-1.5 h-5 bg-black rounded-full"></div>
                <h2 className="text-base font-bold text-gray-900">Send an Inquiry</h2>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3 flex-1 flex flex-col justify-between">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-gray-700">Full Name</label>
                    <input
                      type="text"
                      name="clientName"
                      value={formData.clientName}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5 outline-none focus:border-black focus:bg-white transition-all text-xs text-gray-900 placeholder:text-gray-400 font-medium"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-gray-700">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5 outline-none focus:border-black focus:bg-white transition-all text-xs text-gray-900 placeholder:text-gray-400 font-medium"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-gray-700">How can we assist you?</label>
                  <textarea
                    name="messages"
                    value={formData.messages}
                    onChange={handleChange}
                    placeholder="Share the details of your request..."
                    rows={3}
                    className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 outline-none focus:border-black focus:bg-white transition-all text-xs text-gray-900 placeholder:text-gray-400 font-medium resize-none h-20"
                  ></textarea>
                </div>

                {/* Sleek, Non-Full-Width Action Button */}
                <div className="pt-1">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    disabled={loading}
                    className="w-auto px-7 py-2 bg-black hover:bg-gray-800 text-white font-medium rounded-full shadow-sm transition-all flex items-center justify-center gap-2 disabled:opacity-50 text-xs"
                  >
                    {loading ? (
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <FaPaperPlane className="w-3 h-3" />
                      </>
                    )}
                  </motion.button>
                </div>
              </form>
            </motion.div>

          </div>
        </div>
      </Container>
    </div>
  );
};

export default Contact;
