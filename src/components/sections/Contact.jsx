// src/components/sections/Contact.jsx
import React from 'react';
import { FaPhone, FaEnvelope, FaWhatsapp, FaMapMarkerAlt, FaClock } from 'react-icons/fa';
import { Button } from '../common/Button';
import { servicesData, contactInfo, formConfig } from '../../data';
import { useForm, validateEmail, validateRequired } from '../../hooks';

const ContactForm = ({ onSubmit }) => {
  const validate = (values) => {
    const errors = {};
    if (!validateRequired(values.name)) errors.name = 'Name is required';
    if (!validateEmail(values.email)) errors.email = 'Valid email is required';
    if (!validateRequired(values.message)) errors.message = 'Message is required';
    return errors;
  };

  const { formData, errors, touched, isSubmitting, handleChange, handleBlur, handleSubmit } = useForm(
    formConfig.initialValues,
    onSubmit,
    validate
  );

  return (
    <form onSubmit={handleSubmit} className="bg-white/5 backdrop-blur-sm p-6 md:p-8 rounded-2xl border border-white/10">
      <h3 className="text-2xl font-bold text-white mb-6 tracking-tight font-heading">Send us a message</h3>
      <div className="space-y-4">
        <div>
          <label className="block text-white mb-2 font-medium tracking-wide text-sm">Your Name *</label>
          <input 
            type="text" 
            name="name" 
            value={formData.name} 
            onChange={handleChange}
            onBlur={handleBlur}
            className={`w-full px-4 py-3 bg-white/10 border rounded-lg text-white placeholder-gray-400 focus:outline-none transition font-medium tracking-wide ${
              errors.name && touched.name ? 'border-red-500' : 'border-white/20 focus:border-blue-500'
            }`}
            placeholder="John Doe"
          />
          {errors.name && touched.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
        </div>

        <div>
          <label className="block text-white mb-2 font-medium tracking-wide text-sm">Email Address *</label>
          <input 
            type="email" 
            name="email" 
            value={formData.email} 
            onChange={handleChange}
            onBlur={handleBlur}
            className={`w-full px-4 py-3 bg-white/10 border rounded-lg text-white placeholder-gray-400 focus:outline-none transition font-medium tracking-wide ${
              errors.email && touched.email ? 'border-red-500' : 'border-white/20 focus:border-blue-500'
            }`}
            placeholder="john@example.com"
          />
          {errors.email && touched.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
        </div>

        <div>
          <label className="block text-white mb-2 font-medium tracking-wide text-sm">Service Needed</label>
          <select 
            name="service" 
            value={formData.service} 
            onChange={handleChange}
            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:border-blue-500 focus:outline-none transition font-medium tracking-wide"
          >
            <option value="">Select a Service</option>
            {servicesData.map((service) => (
              <option key={service.id} value={service.title} className="bg-gray-800">{service.title}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-white mb-2 font-medium tracking-wide text-sm">Budget Range</label>
          <select 
            name="budget" 
            value={formData.budget} 
            onChange={handleChange}
            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:border-blue-500 focus:outline-none transition font-medium tracking-wide"
          >
            <option value="">Select Budget</option>
            {formConfig.budgetOptions.map((option) => (
              <option key={option.value} value={option.value} className="bg-gray-800">{option.label}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-white mb-2 font-medium tracking-wide text-sm">Project Details *</label>
          <textarea 
            name="message" 
            value={formData.message} 
            onChange={handleChange}
            onBlur={handleBlur}
            rows="4" 
            className={`w-full px-4 py-3 bg-white/10 border rounded-lg text-white placeholder-gray-400 focus:outline-none transition resize-none font-medium tracking-wide ${
              errors.message && touched.message ? 'border-red-500' : 'border-white/20 focus:border-blue-500'
            }`}
            placeholder="Tell us about your project..."
          />
          {errors.message && touched.message && <p className="text-red-400 text-xs mt-1">{errors.message}</p>}
        </div>

        <Button type="submit" disabled={isSubmitting} loading={isSubmitting} className="w-full">
          Send Message
        </Button>
      </div>
    </form>
  );
};

const ContactInfo = () => {
  const contactItems = [
    { icon: FaPhone, color: "blue", label: "Phone", value: contactInfo.phone, href: `tel:${contactInfo.phone}` },
    { icon: FaEnvelope, color: "purple", label: "Email", value: contactInfo.email, href: `mailto:${contactInfo.email}` },
    { icon: FaWhatsapp, color: "green", label: "WhatsApp", value: contactInfo.whatsapp, href: `https://wa.me/${contactInfo.whatsapp.replace(/[^0-9]/g, '')}` },
    { icon: FaMapMarkerAlt, color: "red", label: "Address", value: contactInfo.address, href: null },
    { icon: FaClock, color: "orange", label: "Working Hours", value: contactInfo.workingHours.weekdays, href: null }
  ];

  const steps = [
    { step: 1, title: "Initial Consultation", desc: "We'll discuss your vision in detail", color: "blue" },
    { step: 2, title: "Custom Proposal", desc: "Detailed plan with timeline & pricing", color: "purple" },
    { step: 3, title: "Development", desc: "Agile development with regular updates", color: "pink" },
    { step: 4, title: "Launch & Support", desc: "Deployment and ongoing maintenance", color: "green" }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white/5 backdrop-blur-sm p-6 md:p-8 rounded-2xl border border-white/10">
        <h3 className="text-2xl font-bold text-white mb-6 tracking-tight font-heading">Get In Touch</h3>
        <div className="space-y-4">
          {contactItems.map((item, idx) => (
            <div key={idx} className="flex items-center p-3 rounded-xl hover:bg-white/5 transition group">
              <div className={`w-12 h-12 bg-${item.color}-500/20 rounded-full flex items-center justify-center mr-4 group-hover:scale-110 transition-transform`}>
                <item.icon className={`text-${item.color}-400 text-xl`} />
              </div>
              <div>
                <div className="text-gray-400 text-sm font-medium tracking-wide">{item.label}</div>
                {item.href ? (
                  <a href={item.href} className="text-white font-semibold tracking-wide hover:text-blue-400 transition">
                    {item.value}
                  </a>
                ) : (
                  <div className="text-white font-semibold tracking-wide">{item.value}</div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 backdrop-blur-sm p-6 md:p-8 rounded-2xl border border-blue-500/30">
        <h3 className="text-2xl font-bold text-white mb-6 tracking-tight font-heading">How We Work</h3>
        <div className="space-y-5">
          {steps.map((item) => (
            <div key={item.step} className="flex items-start group">
              <div className={`w-8 h-8 bg-${item.color}-500 rounded-full flex items-center justify-center text-white font-bold mr-3 flex-shrink-0 font-heading shadow-lg group-hover:scale-110 transition-transform`}>
                {item.step}
              </div>
              <div>
                <h4 className="text-white font-semibold tracking-tight font-heading">{item.title}</h4>
                <p className="text-gray-400 text-sm font-light tracking-wide">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 pt-4 border-t border-white/10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/20 rounded-full">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-green-400 text-sm font-medium">Usually responds within 2 hours</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export const Contact = () => {
  const handleFormSubmit = async (formData) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log("Form submitted:", formData);
    alert("Thank you! Our team will contact you within 24 hours.");
  };

  return (
    <section id="contact" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 animate-fadeInUp">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight font-heading">
            Let's Build <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Together</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto font-light tracking-wide">
            Share your vision and we'll transform it into reality
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          <ContactForm onSubmit={handleFormSubmit} />
          <ContactInfo />
        </div>
      </div>
    </section>
  );
};