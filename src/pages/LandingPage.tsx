import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { ArrowRight, Wifi, BookOpen, Users, Smartphone } from 'lucide-react';

const LandingPage = () => {
  const features = [
    {
      icon: Wifi,
      title: 'Offline Access',
      description: 'Download lessons and study without internet connectivity. Perfect for rural areas with limited connectivity.',
    },
    {
      icon: BookOpen,
      title: 'Interactive Lessons',
      description: 'Engaging multimedia content with videos, animations, and interactive exercises to enhance learning.',
    },
    {
      icon: Users,
      title: 'Teacher Dashboard',
      description: 'Comprehensive tools for teachers to manage students, track progress, and upload educational content.',
    },
    {
      icon: Smartphone,
      title: 'Low-End Device Support',
      description: 'Optimized for basic smartphones and tablets, ensuring accessibility for all students.',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Digital Learning for 
              <span className="text-blue-200"> Rural Schools</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
              Empowering students and teachers with accessible, offline-capable digital education 
              tools designed specifically for rural communities.
            </p>
            <Link
              to="/signup"
              className="inline-flex items-center space-x-2 bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-50 transition-colors shadow-lg"
            >
              <span>Get Started</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Built for Rural Education
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our platform addresses the unique challenges of rural schools with 
              innovative features designed for low-resource environments.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                <div className="bg-blue-100 w-16 h-16 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Bridging the Digital Divide
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Digital Saksharta is committed to making quality education accessible 
                to every student, regardless of their location or economic background. 
                Our platform is specifically designed to work in challenging environments 
                with limited infrastructure.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                We believe that every child deserves access to modern educational tools 
                and resources that can help them reach their full potential.
              </p>
              <Link
                to="/signup"
                className="inline-flex items-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                <span>Join Our Mission</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl p-8 lg:p-12">
              <div className="grid grid-cols-2 gap-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">50+</div>
                  <div className="text-gray-700">Schools Connected</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">1000+</div>
                  <div className="text-gray-700">Students Learning</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">200+</div>
                  <div className="text-gray-700">Teachers Trained</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">15+</div>
                  <div className="text-gray-700">States Reached</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LandingPage;