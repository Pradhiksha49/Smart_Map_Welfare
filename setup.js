const mongoose = require('mongoose');
const Scheme = require('./models/Scheme');
require('dotenv').config();

// Sample schemes data
const sampleSchemes = [
  {
    name: "Post Matric Scholarship",
    description: "Scholarship for SC/ST/OBC students pursuing post-matric education",
    eligibility: {
      income: { min: 0, max: 250000 },
      categories: ["sc", "st", "obc"],
      age: { min: 18, max: 35 }
    },
    benefits: "Full tuition fee waiver and maintenance allowance",
    applicationProcess: "https://scholarships.gov.in/",
    documents: ["Aadhaar card", "Income certificate", "Caste certificate", "Mark sheets"]
  },
  {
    name: "PM Awas Yojana - Gramin",
    description: "Affordable housing scheme for rural poor",
    eligibility: {
      income: { min: 0, max: 300000 },
      categories: ["general", "sc", "st", "obc"],
      location: ["rural"]
    },
    benefits: "₹1.2 lakh financial assistance for house construction",
    applicationProcess: "https://pmayg.nic.in/",
    documents: ["Aadhaar card", "Income certificate", "Land documents", "BPL card"]
  },
  {
    name: "Ayushman Bharat",
    description: "Health insurance scheme for vulnerable families",
    eligibility: {
      income: { min: 0, max: 500000 },
      categories: ["general", "sc", "st", "obc"]
    },
    benefits: "₹5 lakh health insurance coverage per family per year",
    applicationProcess: "https://pmjay.gov.in/",
    documents: ["Aadhaar card", "Ration card", "Income certificate"]
  },
  {
    name: "MUDRA Loan",
    description: "Micro finance loans for small businesses",
    eligibility: {
      income: { min: 0, max: 1000000 },
      categories: ["general", "sc", "st", "obc"]
    },
    benefits: "Loan up to ₹10 lakh for micro enterprises",
    applicationProcess: "https://www.mudra.org.in/",
    documents: ["Aadhaar card", "Business plan", "Bank account details"]
  }
];

async function setupDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/smart_map_welfare');
    
    // Clear existing schemes
    await Scheme.deleteMany({});
    
    // Insert sample schemes
    await Scheme.insertMany(sampleSchemes);
    
    console.log('Database setup completed successfully!');
    console.log('Sample schemes added:', sampleSchemes.length);
    
    process.exit(0);
  } catch (error) {
    console.error('Database setup failed:', error);
    process.exit(1);
  }
}

setupDatabase();
