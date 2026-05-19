import { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle,
} from "lucide-react";

import { FaFacebookF, FaXTwitter } from "react-icons/fa6";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      console.log("Form Submitted:", formData);
      setSubmitted(true);
      setIsSubmitting(false);

      setTimeout(() => {
        setSubmitted(false);
        setFormData({
          name: "",
          email: "",
          phone: "",
          message: "",
        });
      }, 3000);
    }, 1200);
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* HERO SECTION */}
      <section className="relative bg-darkGreen py-28 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=2000"
            alt="Hospital"
            className="w-full h-full object-cover opacity-20"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Get In Touch
          </h1>

          <p className="text-gray-200 text-xl max-w-2xl mx-auto">
            We’re always available to assist you with appointments,
            consultations, emergency support, and healthcare inquiries.
          </p>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            
            {/* LEFT SIDE */}
            <div>
              <h2 className="text-4xl font-bold text-darkBlue mb-6">
                We'd Love to Hear From You
              </h2>

              <p className="text-gray-600 text-lg leading-relaxed mb-12">
                Our dedicated healthcare team is committed to providing
                fast responses and exceptional patient support.
              </p>

              <div className="space-y-6">
                
                {/* PHONE */}
                <div className="bg-white p-7 rounded-3xl shadow-sm flex gap-6 hover:shadow-xl transition-all duration-300">
                  <div className="bg-lemon/10 p-4 rounded-2xl text-darkBlue flex-shrink-0">
                    <Phone size={32} />
                  </div>

                  <div>
                    <h3 className="font-semibold text-xl text-darkBlue">
                      Call Us
                    </h3>

                    <p className="text-2xl font-medium text-gray-800 mt-2">
                      +234 800 123 4567
                    </p>

                    <p className="text-gray-500 mt-1">
                      24/7 Emergency Support
                    </p>
                  </div>
                </div>

                {/* EMAIL */}
                <div className="bg-white p-7 rounded-3xl shadow-sm flex gap-6 hover:shadow-xl transition-all duration-300">
                  <div className="bg-lemon/10 p-4 rounded-2xl text-darkBlue flex-shrink-0">
                    <Mail size={32} />
                  </div>

                  <div>
                    <h3 className="font-semibold text-xl text-darkBlue">
                      Email Us
                    </h3>

                    <p className="text-gray-800 mt-2">
                      support@atlashospital.com
                    </p>

                    <p className="text-gray-500 mt-1">
                      Response within 24 hours
                    </p>
                  </div>
                </div>

                {/* LOCATION */}
                <div className="bg-white p-7 rounded-3xl shadow-sm flex gap-6 hover:shadow-xl transition-all duration-300">
                  <div className="bg-lemon/10 p-4 rounded-2xl text-darkBlue flex-shrink-0">
                    <MapPin size={32} />
                  </div>

                  <div>
                    <h3 className="font-semibold text-xl text-darkBlue">
                      Visit Us
                    </h3>

                    <p className="text-gray-800 mt-2">
                      25 Victoria Island Road,
                      <br />
                      Lagos, Nigeria
                    </p>
                  </div>
                </div>

                {/* HOURS */}
                <div className="bg-white p-7 rounded-3xl shadow-sm flex gap-6 hover:shadow-xl transition-all duration-300">
                  <div className="bg-lemon/10 p-4 rounded-2xl text-darkBlue flex-shrink-0">
                    <Clock size={32} />
                  </div>

                  <div>
                    <h3 className="font-semibold text-xl text-darkBlue">
                      Working Hours
                    </h3>

                    <p className="text-gray-800 mt-2">
                      Open 24 Hours Daily
                    </p>
                  </div>
                </div>
              </div>

              {/* SOCIAL MEDIA */}
              <div className="mt-12">
                <p className="text-gray-600 mb-4 font-medium">
                  Follow Us
                </p>

                <div className="flex gap-4">
                  
                  {/* FACEBOOK */}
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-darkBlue text-white rounded-2xl flex items-center justify-center hover:bg-lemon hover:text-darkBlue transition"
                  >
                    <FaFacebookF size={20} />
                  </a>

                  
                  {/* X / TWITTER */}
                  <a
                    href="https://x.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-darkBlue text-white rounded-2xl flex items-center justify-center hover:bg-lemon hover:text-darkBlue transition"
                  >
                    <FaXTwitter size={20} />
                  </a>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE - FORM */}
            <div className="bg-white rounded-[32px] p-10 shadow-xl">
              {submitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <CheckCircle className="w-20 h-20 text-green-500 mb-6" />

                  <h3 className="text-2xl font-bold text-darkBlue">
                    Thank You!
                  </h3>

                  <p className="text-gray-600 mt-3">
                    Your message has been received.
                    We’ll get back to you shortly.
                  </p>
                </div>
              ) : (
                <>
                  <h2 className="text-3xl font-bold text-darkBlue mb-8">
                    Send Us A Message
                  </h2>

                  <form
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    {/* NAME */}
                    <div>
                      <label className="block text-darkBlue font-medium mb-2">
                        Full Name
                      </label>

                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="John Doe"
                        className="w-full border border-gray-200 rounded-2xl px-6 py-4 focus:border-lemon outline-none transition"
                      />
                    </div>

                    {/* EMAIL + PHONE */}
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-darkBlue font-medium mb-2">
                          Email Address
                        </label>

                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          placeholder="you@example.com"
                          className="w-full border border-gray-200 rounded-2xl px-6 py-4 focus:border-lemon outline-none transition"
                        />
                      </div>

                      <div>
                        <label className="block text-darkBlue font-medium mb-2">
                          Phone Number
                        </label>

                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+234 801 234 5678"
                          className="w-full border border-gray-200 rounded-2xl px-6 py-4 focus:border-lemon outline-none transition"
                        />
                      </div>
                    </div>

                    {/* MESSAGE */}
                    <div>
                      <label className="block text-darkBlue font-medium mb-2">
                        Message
                      </label>

                      <textarea
                        rows="6"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        placeholder="How can we help you today?"
                        className="w-full border border-gray-200 rounded-3xl px-6 py-4 focus:border-lemon outline-none resize-none transition"
                      ></textarea>
                    </div>

                    {/* BUTTON */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-lemon hover:bg-darkBlue hover:text-white text-darkBlue font-semibold py-4 rounded-2xl flex items-center justify-center gap-3 transition disabled:opacity-70"
                    >
                      {isSubmitting ? "Sending..." : "Send Message"}

                      {!isSubmitting && <Send size={20} />}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;