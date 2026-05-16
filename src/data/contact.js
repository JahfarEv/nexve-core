// src/data/contact.js
export const contactInfo = {
  phone: "+91 12345 67890",
  email: "hello@nexve-core.com",
  whatsapp: "+91 12345 67890",
  address: "123 Tech Hub, Silicon Valley, CA 94025",
  socialLinks: {
    linkedin: "https://linkedin.com/company/nexve-core",
    twitter: "https://twitter.com/nexve-core",
    instagram: "https://instagram.com/nexve-core",
    github: "https://github.com/nexve-core"
  },
  workingHours: {
    weekdays: "9:00 AM - 6:00 PM",
    saturday: "10:00 AM - 4:00 PM",
    sunday: "Closed"
  }
};

export const formConfig = {
  initialValues: {
    name: "",
    email: "",
    service: "",
    budget: "",
    message: ""
  },
  budgetOptions: [
    { value: "under-1000", label: "Under $1,000" },
    { value: "1000-5000", label: "$1,000 - $5,000" },
    { value: "5000-10000", label: "$5,000 - $10,000" },
    { value: "10000-25000", label: "$10,000 - $25,000" },
    { value: "25000+", label: "$25,000+" }
  ]
};