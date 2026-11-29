import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "react-hot-toast";
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaPaperPlane } from "react-icons/fa";
import Container from "../components/Container";

const ContactCard = ({ icon: Icon, title, content, subContent, badge, badgeColor, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 15 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.3 }}
    className="bg-white border border-slate-100 p-5 rounded-3xl text-left shadow-sm hover:shadow-md transition-all group flex-1 flex flex-col justify-between relative overflow-hidden"
  >
    <div className="flex items-start justify-between w-full mb-2">
      <div className="w-10 h-10 rounded-2xl bg-cyan-50 text-cyan-600 flex items-center justify-center transition-colors group-hover:bg-indigo-50 group-hover:text-indigo-600">
        <Icon className="w-4 h-4" />
      </div>
      {badge && (
        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${badgeColor || "bg-cyan-600 text-white"}`}>
          {badge}
        </span>
      )}
    </div>

    <div>
      <h3 className="text-sm font-bold text-slate-800 mb-0.5">{title}</h3>
      <div className="text-xs font-semibold text-slate-900 mb-0.5 truncate">{content}</div>
      {subContent && (
        <div className="text-[10px] text-slate-400 font-medium tracking-wide">
          {subContent}
        </div>
      )}
    </div>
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
    <div className="bg-[#f3f4f6] text-slate-900 h-[calc(100vh-80px)] flex flex-col justify-center overflow-hidden font-sans">
      <Container className="py-2">
        <div className="max-w-5xl mx-auto w-full">
          
          {/* Header Section: Admin Dashboard Style */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-center mb-6"
          >
            <h1 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900">
              Contact <span className="text-[#4338ca]">Us</span>
            </h1>
            <p className="text-slate-500 text-xs md:text-sm mt-1 font-medium">
              We&apos;re here to help. Reach out with inquiries, feedback, or support requests.
            </p>
          </motion.div>

          {/* Main Layout Grid - Equal Height & Proportional Fill */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch h-[480px]">
            
            {/* Left Column: 3 Contact Cards Styled matching Admin Dashboard Cards */}
            <div className="lg:col-span-4 flex flex-col justify-between gap-3.5 max-w-sm w-full mx-auto h-full">
              <ContactCard
                icon={FaEnvelope}
                title="Email Support"
                content="click2buy@support.com"
                subContent="Expert help within 24h"
                badge="+24h"
                badgeColor="bg-cyan-600 text-white"
                delay={0.1}
              />
              <ContactCard
                icon={FaPhone}
                title="Direct Call"
                content="+91 98765 43210"
                subContent="Mon - Sat, 9am - 6pm"
                badge="Call"
                badgeColor="bg-pink-600 text-white"
                delay={0.15}
              />
              <ContactCard
                icon={FaMapMarkerAlt}
                title="Our Studio"
                content="Silicon Valley, Sector 4, Bangalore"
                subContent="The heart of innovation"
                badge="HQ"
                badgeColor="bg-indigo-600 text-white"
                delay={0.2}
              />
            </div>

            {/* Right Column: Send an Inquiry Form matching Admin Card styling */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="lg:col-span-8 bg-white border border-slate-100 p-8 rounded-[2rem] shadow-sm flex flex-col justify-between h-full relative"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-1.5 h-6 bg-[#4338ca] rounded-full"></div>
                <h2 className="text-xl font-bold text-slate-900">Send an Inquiry</h2>
              </div>

              <form onSubmit={handleSubmit} className="flex-1 flex flex-col justify-between space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Full Name</label>
                    <input
                      type="text"
                      name="clientName"
                      value={formData.clientName}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full bg-[#f8fafc] border border-slate-200 rounded-2xl px-4 py-2.5 outline-none focus:border-[#4338ca] focus:bg-white focus:ring-2 focus:ring-indigo-100 transition-all text-sm text-slate-900 placeholder:text-slate-400 font-medium"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="w-full bg-[#f8fafc] border border-slate-200 rounded-2xl px-4 py-2.5 outline-none focus:border-[#4338ca] focus:bg-white focus:ring-2 focus:ring-indigo-100 transition-all text-sm text-slate-900 placeholder:text-slate-400 font-medium"
                    />
                  </div>
                </div>

                <div className="space-y-1.5 flex-1 flex flex-col">
                  <label className="text-xs font-bold text-slate-700">How can we assist you?</label>
                  <textarea
                    name="messages"
                    value={formData.messages}
                    onChange={handleChange}
                    placeholder="Share the details of your request..."
                    className="w-full flex-1 min-h-[90px] bg-[#f8fafc] border border-slate-200 rounded-2xl px-4 py-3 outline-none focus:border-[#4338ca] focus:bg-white focus:ring-2 focus:ring-indigo-100 transition-all text-sm text-slate-900 placeholder:text-slate-400 font-medium resize-none"
                  ></textarea>
                </div>

                {/* Submit Button styled in theme royal indigo */}
                <div className="pt-2">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    disabled={loading}
                    className="w-auto px-8 py-3 bg-[#4338ca] hover:bg-[#3730a3] text-white font-semibold rounded-full shadow-md shadow-indigo-200 transition-all flex items-center justify-center gap-2.5 disabled:opacity-50 text-sm"
                  >
                    {loading ? (
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <FaPaperPlane className="w-3.5 h-3.5" />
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
