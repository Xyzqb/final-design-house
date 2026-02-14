import { useEffect, useRef, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import {
  motion,
  AnimatePresence,
} from "framer-motion";



import { Send, Mail, Phone, Clock, MapPin, Loader2, CheckCircle } from "lucide-react";
import { toast } from "react-toastify";

import Topbar from "@/components/layout/Topbar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/sections/Footer";
import DynamicHero from "@/components/layout/DynamicHero";
import { api } from "@/lib/api";
import { useSettings } from "@/hooks/useSettings";

const Contact = () => {
  const { settings } = useSettings();




  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-out-cubic",
      offset: 60,
    });
  }, []);

  const pathVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: {
        pathLength: { duration: 1.5, ease: "easeInOut", delay: 0.5 },
        opacity: { duration: 0.3, delay: 0.5 },
      },
    },
  };

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: ""
  });

  const [submitting, setSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });

    // Clear error when user starts typing
    if (errors[name as keyof typeof errors]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  // Validation function
  const validateForm = () => {
    const newErrors = {
      name: "",
      email: "",
      phone: "",
      message: ""
    };
    let isValid = true;

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
      isValid = false;
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
      isValid = false;
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
      isValid = false;
    }

    // Phone validation
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
      isValid = false;
    } else if (!/^[0-9]{10}$/.test(formData.phone.replace(/[^0-9]/g, ""))) {
      newErrors.phone = "Please enter a valid 10-digit phone number";
      isValid = false;
    }

    // Message validation (optional but if provided, must be meaningful)
    if (formData.message.trim() && formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async () => {
    // Validate form
    if (!validateForm()) {
      toast.error("Please fix the errors in the form");
      return;
    }

    try {
      setSubmitting(true);

      const submitData = {
        name: formData.name.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim().toLowerCase(),
        service: formData.service.trim(),
        message: formData.message.trim()
      };

      const response = await api.post("/api/contacts", submitData);

      if (response.data.success) {
        // Show success state
        setIsSuccess(true);

        // Reset form after 4 seconds
        setTimeout(() => {
          setFormData({
            name: "",
            phone: "",
            email: "",
            service: "",
            message: ""
          });
          setErrors({
            name: "",
            email: "",
            phone: "",
            message: ""
          });

          setIsSuccess(false);
        }, 4000);
      }
    } catch (error: any) {
      console.error("Submit error:", error);

      const errorMessage = error.response?.data?.message ||
        "Failed to submit your message. Please try again.";

      toast.error(errorMessage);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Topbar />
      <Navbar />

      {/* Dynamic HERO SECTION */}
      <DynamicHero
        pageName="Contact Us"
        fallbackImage="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1920&q=80"
      />

      {/* OFFICE LOCATIONS SECTION */}
      <section className="relative py-20 px-4 bg-gradient-to-b from-white via-gray-50 to-white">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {settings?.addresses?.length ? (
              settings.addresses.map((office, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white border-2 border-gray-200 p-5 hover:shadow-2xl hover:border-[#134698] transition-all duration-300"
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-10 h-10 bg-[#DE802B]/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-[#DE802B]" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#134698] uppercase tracking-wide">
                        {office.title || office.city}
                      </h3>
                      <p className="text-xs font-semibold text-[#DE802B]">{office.city}</p>
                    </div>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed">{office.street}, {office.city}, {office.state} {office.zipCode}</p>
                </motion.div>
              ))
            ) : (
              <div className="col-span-4 text-center text-gray-400 py-10">Loading locations...</div>
            )}

          </div>
        </div>
      </section>

      {/* CONTACT FORM SECTION */}
      <section className="relative py-10 px-4 bg-white border-t border-gray-200">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-3 mb-4"
            >
              <div className="h-px w-10 bg-gradient-to-r from-transparent to-[#134698]"></div>
              <span className="text-sm md:text-base uppercase tracking-[0.35em] text-[#134698] font-bold">
                GET IN TOUCH
              </span>
              <div className="h-px w-10 bg-gradient-to-l from-transparent to-[#134698]"></div>
            </motion.div>

            <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900">
              Send Your Details or <span className="text-[#DE802B]">Contact Us</span>
            </h2>
          </motion.div>

          <div className="grid lg:grid-cols-5 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2 space-y-6"
            >
              <div className="border-l-4 border-[#DE802B] pl-6 py-4 bg-gray-50">
                <div className="flex items-center gap-3 mb-3">
                  <Phone className="w-6 h-6 text-[#DE802B]" />
                  <h3 className="text-lg font-bold text-gray-900 uppercase tracking-wide">Call Us</h3>
                </div>
                <div className="space-y-2 text-sm text-gray-700 font-medium">
                  {settings?.phones?.filter(p => p.forContact).map((p, i) => (
                    <a key={i} href={`tel:${p.phone.replace(/[^0-9+]/g, "")}`} className="hover:text-[#DE802B] transition-colors cursor-pointer block">
                      {p.phone}
                    </a>
                  ))}
                  {!settings?.phones?.some(p => p.forContact) && <p className="text-gray-400 italic">No contact number available</p>}
                </div>
              </div>

              <div className="border-l-4 border-[#134698] pl-6 py-4 bg-gray-50">
                <div className="flex items-center gap-3 mb-3">
                  <Mail className="w-6 h-6 text-[#134698]" />
                  <h3 className="text-lg font-bold text-gray-900 uppercase tracking-wide">Email Us</h3>
                </div>
                <div className="space-y-2 text-sm text-gray-700 font-medium">
                  {settings?.emails?.filter(e => e.forContact).map((e, i) => (
                    <a key={i} href={`mailto:${e.email}`} className="text-sm text-gray-700 font-medium hover:text-[#134698] transition-colors cursor-pointer block">{e.email}</a>
                  ))}
                  {!settings?.emails?.some(e => e.forContact) && <p className="text-gray-400 italic">No email available</p>}
                </div>
              </div>

              <div className="border-l-4 border-[#DE802B] pl-6 py-4 bg-gray-50">
                <div className="flex items-center gap-3 mb-3">
                  <Clock className="w-6 h-6 text-[#DE802B]" />
                  <h3 className="text-lg font-bold text-gray-900 uppercase tracking-wide">Working Hours</h3>
                </div>
                <div className="space-y-1 text-sm text-gray-700 font-medium">
                  <p>Mon - Sat: 9:00 AM - 6:00 PM</p>
                  <p>Sunday: Closed</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-3"
            >
              <AnimatePresence mode="wait">
                {isSuccess ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="border-2 border-green-500 p-12 bg-green-50 shadow-lg flex flex-col items-center justify-center min-h-[500px]"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                    >
                      <CheckCircle className="w-24 h-24 text-green-500 mb-6" />
                    </motion.div>

                    <motion.h3
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                      className="text-3xl font-bold text-gray-900 mb-4 text-center"
                    >
                      Message Sent Successfully!
                    </motion.h3>

                    <motion.p
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                      className="text-gray-600 text-center mb-8 max-w-md text-lg"
                    >
                      Thank you for contacting us! Our team will get back to you within 24 hours.
                    </motion.p>

                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.5 }}
                      className="flex items-center gap-2 text-sm text-gray-500"
                    >
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      Form will reset automatically...
                    </motion.div>
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="border-2 border-gray-200 p-6 bg-white shadow-lg"
                  >
                    <div className="space-y-4">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <input
                            type="text"
                            name="name"
                            placeholder="Full Name..."
                            value={formData.name}
                            onChange={handleInputChange}
                            className={`w-full px-4 py-3 border-2 ${errors.name ? 'border-red-500' : 'border-gray-300'} focus:outline-none focus:border-[#134698] transition-colors text-sm`}
                            required
                            disabled={submitting}
                          />
                          {errors.name && (
                            <p className="text-red-500 text-xs mt-1">{errors.name}</p>
                          )}
                        </div>

                        <div>
                          <input
                            type="tel"
                            name="phone"
                            placeholder="Phone Number..."
                            value={formData.phone}
                            onChange={handleInputChange}
                            className={`w-full px-4 py-3 border-2 ${errors.phone ? 'border-red-500' : 'border-gray-300'} focus:outline-none focus:border-[#134698] transition-colors text-sm`}
                            required
                            disabled={submitting}
                          />
                          {errors.phone && (
                            <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
                          )}
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <input
                            type="email"
                            name="email"
                            placeholder="Email Address..."
                            value={formData.email}
                            onChange={handleInputChange}
                            className={`w-full px-4 py-3 border-2 ${errors.email ? 'border-red-500' : 'border-gray-300'} focus:outline-none focus:border-[#134698] transition-colors text-sm`}
                            required
                            disabled={submitting}
                          />
                          {errors.email && (
                            <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                          )}
                        </div>

                        <select
                          name="service"
                          value={formData.service}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border-2 border-gray-300 focus:outline-none focus:border-[#134698] transition-colors text-sm bg-white"
                          disabled={submitting}
                        >
                          <option value="">Select Service...</option>
                          <option value="retail">Retail Interior</option>
                          <option value="corporate">Corporate Interior</option>
                          <option value="restaurant">Restaurant Interior</option>
                          <option value="furniture">Custom Furniture</option>
                          <option value="kiosk">Kiosk & Signage</option>
                          <option value="other">Other</option>
                        </select>
                      </div>

                      <div>
                        <textarea
                          name="message"
                          placeholder="Tell us about your project..."
                          value={formData.message}
                          onChange={handleInputChange}
                          rows={5}
                          className={`w-full px-4 py-3 border-2 ${errors.message ? 'border-red-500' : 'border-gray-300'} focus:outline-none focus:border-[#134698] transition-colors resize-none text-sm`}
                          disabled={submitting}
                        />
                        {errors.message && (
                          <p className="text-red-500 text-xs mt-1">{errors.message}</p>
                        )}
                      </div>

                      <button
                        onClick={handleSubmit}
                        disabled={submitting}
                        className="w-full bg-[#DE802B] hover:bg-[#c97024] text-white font-bold py-4 px-6 transition-all duration-300 flex items-center justify-center gap-2 uppercase tracking-wider text-sm shadow-lg hover:shadow-xl disabled:bg-gray-400 disabled:cursor-not-allowed"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Sending...
                          </>
                        ) : (
                          <>
                            Send Message
                            <Send className="w-4 h-4" />
                          </>
                        )}
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </section>

      {/* MAP SECTION */}
      <section className="relative py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="border-2 border-gray-200 overflow-hidden shadow-xl" data-aos="zoom-in">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224346.61252705822!2d77.22288779999999!3d28.667856!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfb89c993c94f%3A0xa0b3c2e1d86f7e0f!2sMohan%20Nagar%2C%20Ghaziabad%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;