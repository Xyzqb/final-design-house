import { useEffect, useRef, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import {
  motion,
  AnimatePresence,
} from "framer-motion";



import { Briefcase, MapPin, Send, Mail, Phone, Upload, Loader2, CheckCircle } from "lucide-react";
import { toast } from "react-toastify";

import Topbar from "@/components/layout/Topbar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/sections/Footer";
import DynamicHero from "@/components/layout/DynamicHero";
import { api } from "@/lib/api";

interface Vacancy {
  _id: string;
  title: string;
  experience: string;
  salary: string;
  location: string;
  description?: string;
  requirements: string[];
  vacancyCount?: number;
  status: string;
  order: number;
  createdAt: string;
}

const Career = () => {

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [jobs, setJobs] = useState<Vacancy[]>([]);
  const [loading, setLoading] = useState(true);
  const [isSuccess, setIsSuccess] = useState(false);



  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-out-cubic",
      offset: 60,
    });
    fetchVacancies();
  }, []);

  // Fetch vacancies from backend
  const fetchVacancies = async () => {
    try {
      setLoading(true);
      const response = await api.get("/api/vacancies/active", {
        params: {
          limit: 100
        }
      });

      if (response.data.success) {
        const sortedJobs = response.data.vacancies.sort(
          (a: Vacancy, b: Vacancy) => a.order - b.order
        );
        setJobs(sortedJobs);
      }

    } catch (error) {
      console.error("Error fetching vacancies:", error);
      toast.error("Failed to load vacancies. Please try again later.");
      setJobs([]);
    } finally {
      setLoading(false);
    }
  };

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
    subject: "",
    message: ""
  });

  const [resumeFile, setResumeFile] = useState<File | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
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

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const maxSize = 5 * 1024 * 1024; // 5MB

      if (file.size > maxSize) {
        toast.error("File size should not exceed 5MB");
        e.target.value = "";
        return;
      }

      setResumeFile(file);
      toast.success(`File "${file.name}" selected successfully`);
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

      const submitData = new FormData();
      submitData.append("name", formData.name.trim());
      submitData.append("phone", formData.phone.trim());
      submitData.append("email", formData.email.trim().toLowerCase());
      submitData.append("subject", formData.subject.trim());
      submitData.append("message", formData.message.trim());

      if (resumeFile) {
        submitData.append("document", resumeFile);
      }

      const response = await api.post("/api/career", submitData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      if (response.data.success) {
        // Show success state
        setIsSuccess(true);

        // Reset form after 4 seconds
        setTimeout(() => {
          setFormData({
            name: "",
            phone: "",
            email: "",
            subject: "",
            message: ""
          });
          setResumeFile(null);
          setErrors({
            name: "",
            email: "",
            phone: "",
            message: ""
          });

          // Reset file input
          if (fileInputRef.current) {
            fileInputRef.current.value = "";
          }

          setIsSuccess(false);
        }, 4000);
      }
    } catch (error: any) {
      console.error("Submit error:", error);

      const errorMessage = error.response?.data?.message ||
        "Failed to submit application. Please try again.";

      toast.error(errorMessage);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Topbar />
      <Navbar />

      {/* HERO SECTION */}
      <DynamicHero
        pageName="Career"
        fallbackImage="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1920&q=80"
      />

      {/* BROWSER JOBS SECTION */}
      <section className="relative pt-20 pb-8 px-4 bg-gradient-to-b from-white via-gray-50 to-white">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center" data-aos="fade-up">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-3 mb-4"
            >
              <div className="h-px w-10 bg-gradient-to-r from-transparent to-[#134698]"></div>
              <span className="text-sm md:text-base uppercase tracking-[0.35em] text-[#134698] font-bold">
                CURRENT OPENINGS
              </span>
              <div className="h-px w-10 bg-gradient-to-l from-transparent to-[#134698]"></div>
            </motion.div>

            <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">
              Browse <span className="text-[#DE802B]">Jobs</span>
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto text-sm leading-relaxed">
              The provided quality for ideas is awesome and unique in the market rather than the other companies in the same career and international output as shown in below.
            </p>
          </div>

          {loading ? (
            <div className="text-center py-10">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#134698]"></div>
              <p className="mt-4 text-gray-600">Loading vacancies...</p>
            </div>
          ) : jobs.length === 0 ? (
            <div className="text-center py-16">
              <Briefcase className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">No vacancies available at the moment.</p>
              <p className="text-gray-400 text-sm mt-2">Please check back later for new opportunities.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {jobs.map((job, index) => (
                <motion.div
                  key={job._id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white border-2 border-gray-200 p-5 hover:shadow-2xl hover:border-[#134698] transition-all duration-300"
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  <h3 className="text-lg font-bold text-[#134698] mb-3 uppercase tracking-wide">
                    {job.title}
                  </h3>

                  <div className="space-y-1.5 mb-3 text-xs text-gray-700 font-medium">
                    <div className="flex items-center gap-2">
                      <Briefcase className="w-3.5 h-3.5 text-[#DE802B]" />
                      <span>{job.experience}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[#DE802B]">₹</span>
                      <span>{job.salary}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-[#134698]" />
                      <span>{job.location}</span>
                    </div>
                    {job.vacancyCount && job.vacancyCount > 1 && (
                      <div className="flex items-center gap-2">
                        <span className="text-[#DE802B] font-bold">Positions:</span>
                        <span>{job.vacancyCount}</span>
                      </div>
                    )}
                  </div>

                  {job.description && (
                    <p className="text-xs font-semibold text-gray-800 mb-3 bg-gray-50 p-2 border-l-2 border-[#DE802B]">
                      {job.description}
                    </p>
                  )}

                  <ul className="space-y-1.5 text-xs text-gray-600 leading-relaxed">
                    {job.requirements.slice(0, 3).map((req, idx) => (
                      <li key={idx} className="flex gap-2">
                        <span className="text-[#DE802B] mt-0.5 font-bold">→</span>
                        <span>{req}</span>
                      </li>
                    ))}
                    {job.requirements.length > 3 && (
                      <li className="text-[#134698] font-semibold mt-2">
                        +{job.requirements.length - 3} more requirements
                      </li>
                    )}
                  </ul>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CONTACT FORM SECTION */}
      <section className="relative pt-10 pb-16 px-4 bg-white border-t border-gray-200">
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
                  <h3 className="text-lg font-bold text-gray-900 uppercase tracking-wide">Phone Number</h3>
                </div>
                <div className="space-y-2 text-sm text-gray-700 font-medium">
                  <p className="hover:text-[#DE802B] transition-colors cursor-pointer">+91 9654900525</p>
                  <p className="hover:text-[#DE802B] transition-colors cursor-pointer">+91-9810247319</p>
                  <p className="hover:text-[#DE802B] transition-colors cursor-pointer">+91-93106 08427</p>
                </div>
              </div>

              <div className="border-l-4 border-[#134698] pl-6 py-4 bg-gray-50">
                <div className="flex items-center gap-3 mb-3">
                  <Mail className="w-6 h-6 text-[#134698]" />
                  <h3 className="text-lg font-bold text-gray-900 uppercase tracking-wide">Email Address</h3>
                </div>
                <p className="text-sm text-gray-700 font-medium hover:text-[#134698] transition-colors cursor-pointer">info@designhouse.co.in</p>
              </div>

              <div className="border-2 border-[#134698] p-6 bg-[#134698]/5">
                <h4 className="text-base font-bold text-[#134698] mb-3 uppercase">Why Join Us?</h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex gap-2">
                    <span className="text-[#DE802B] font-bold">→</span>
                    <span>Work with industry leaders</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-[#DE802B] font-bold">→</span>
                    <span>Competitive salary packages</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-[#DE802B] font-bold">→</span>
                    <span>Growth opportunities</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-[#DE802B] font-bold">→</span>
                    <span>Professional environment</span>
                  </li>
                </ul>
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
                      Application Submitted Successfully!
                    </motion.h3>

                    <motion.p
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                      className="text-gray-600 text-center mb-8 max-w-md text-lg"
                    >
                      Thank you for applying! Our HR team will review your application and contact you within 48 hours.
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
                            placeholder="Name..."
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

                        <input
                          type="text"
                          name="subject"
                          placeholder="Subject..."
                          value={formData.subject}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border-2 border-gray-300 focus:outline-none focus:border-[#134698] transition-colors text-sm"
                          disabled={submitting}
                        />
                      </div>

                      <div>
                        <textarea
                          name="message"
                          placeholder="Enter Message Here..."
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

                      <div className="border-2 border-dashed border-gray-300 p-4 text-center hover:border-[#134698] transition-colors relative">
                        <input
                          type="file"
                          ref={fileInputRef}
                          onChange={handleFileChange}
                          accept=".pdf,.doc,.docx"
                          className="w-full text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:border-0 file:text-sm file:font-semibold file:bg-[#134698] file:text-white hover:file:bg-[#0f3a7a] cursor-pointer"
                          disabled={submitting}
                        />
                        {resumeFile && (
                          <p className="mt-2 text-xs text-green-600 flex items-center justify-center gap-2">
                            <Upload className="w-4 h-4" />
                            {resumeFile.name}
                          </p>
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

      <Footer />
    </div>
  );
};

export default Career;