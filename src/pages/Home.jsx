import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiDownload, FiEdit, FiAward } from 'react-icons/fi';

export default function Home() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const features = [
    {
      icon: <FiEdit className="text-3xl" />,
      title: 'Easy Customization',
      description: 'Customize templates with your own data in real-time with live preview',
    },
    {
      icon: <FiDownload className="text-3xl" />,
      title: 'Multiple Formats',
      description: 'Download your templates as PDF or Word document instantly',
    },
    {
      icon: <FiAward className="text-3xl" />,
      title: 'Professional Quality',
      description: 'Premium templates designed by professionals for maximum impact',
    },
  ];

  const templates = [
    { name: 'Marriage Biodata', icon: '💍', desc: 'Professional marriage biodata templates' },
    { name: 'Resume', icon: '📄', desc: 'ATS-optimized resume templates' },
    { name: 'Cover Letter', icon: '✉️', desc: 'Compelling cover letter templates' },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute w-96 h-96 bg-white rounded-full blur-3xl -top-20 -left-20"></div>
          <div className="absolute w-96 h-96 bg-white rounded-full blur-3xl -bottom-20 -right-20"></div>
        </div>

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Professional Templates <br /> Made Easy
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-100 max-w-3xl mx-auto">
              Create stunning marriage biodata, resumes, and cover letters. Customize, download, and impress.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/templates"
                className="inline-flex items-center justify-center space-x-2 px-8 py-4 bg-white text-indigo-600 font-bold rounded-lg hover:bg-gray-100 transition-colors"
              >
                <span>Explore Templates</span>
                <FiArrowRight />
              </Link>
              <Link
                to="/register"
                className="inline-flex items-center justify-center space-x-2 px-8 py-4 border-2 border-white text-white font-bold rounded-lg hover:bg-white hover:text-indigo-600 transition-colors"
              >
                <span>Get Started Free</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Why Choose Us?</h2>
            <p className="text-xl text-gray-600">Everything you need to create professional documents</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                className="card text-center"
              >
                <div className="text-indigo-600 mb-4 flex justify-center">{feature.icon}</div>
                <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Template Categories */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Our Template Categories</h2>
            <p className="text-xl text-gray-600">Choose from a variety of professional templates</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {templates.map((template, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.2 }}
                className="card hover:scale-105 transition-transform cursor-pointer text-center"
              >
                <div className="text-6xl mb-4">{template.icon}</div>
                <h3 className="text-2xl font-bold mb-2">{template.name}</h3>
                <p className="text-gray-600">{template.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/templates"
              className="inline-flex items-center space-x-2 px-8 py-3 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 transition-colors"
            >
              <span>Browse All Templates</span>
              <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Create Something Amazing?</h2>
          <p className="text-xl mb-8 text-gray-100">
            Join thousands of users creating professional documents with our templates.
          </p>
          <Link
            to="/register"
            className="inline-flex items-center space-x-2 px-8 py-4 bg-white text-indigo-600 font-bold rounded-lg hover:bg-gray-100 transition-colors"
          >
            <span>Sign Up Now</span>
            <FiArrowRight />
          </Link>
        </div>
      </section>
    </div>
  );
}
