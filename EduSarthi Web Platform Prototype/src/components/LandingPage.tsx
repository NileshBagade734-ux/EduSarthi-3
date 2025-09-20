import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ArrowRight, Brain, MapPin, GraduationCap, Bell, Star, Users, TrendingUp, Award } from 'lucide-react';
import { Page } from '../App';

interface LandingPageProps {
  onNavigate: (page: Page) => void;
}

export function LandingPage({ onNavigate }: LandingPageProps) {
  const features = [
    {
      icon: <Brain className="h-8 w-8 text-blue-600" />,
      title: "AI-Powered Quiz",
      description: "Advanced aptitude assessment using AI to identify your strengths and interests"
    },
    {
      icon: <MapPin className="h-8 w-8 text-purple-600" />,
      title: "Career Mapping",
      description: "Visual career paths showing progression from courses to job roles and salaries"
    },
    {
      icon: <GraduationCap className="h-8 w-8 text-blue-600" />,
      title: "College Finder",
      description: "Find nearby government colleges with courses matching your career goals"
    },
    {
      icon: <Bell className="h-8 w-8 text-purple-600" />,
      title: "Smart Notifications",
      description: "Never miss admission dates, scholarships, or counseling opportunities"
    }
  ];

  const testimonials = [
    {
      name: "Priya Sharma",
      role: "Class 12 Student",
      content: "EduSarthi helped me choose Science stream and find the perfect engineering college nearby!",
      rating: 5
    },
    {
      name: "Rajesh Kumar",
      role: "Parent",
      content: "Amazing platform! My son got clear guidance about career options and admission processes.",
      rating: 5
    },
    {
      name: "Dr. Meena Singh",
      role: "Career Counselor",
      content: "I recommend EduSarthi to all my students. The AI recommendations are incredibly accurate.",
      rating: 5
    }
  ];

  const stats = [
    { label: "Students Guided", value: "50,000+", icon: <Users className="h-5 w-5" /> },
    { label: "Career Paths", value: "200+", icon: <TrendingUp className="h-5 w-5" /> },
    { label: "Partner Colleges", value: "1,500+", icon: <GraduationCap className="h-5 w-5" /> },
    { label: "Success Rate", value: "95%", icon: <Award className="h-5 w-5" /> }
  ];

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-sm border-b border-blue-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <GraduationCap className="h-5 w-5 text-white" />
              </div>
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">EduSarthi</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => onNavigate('about')} className="text-gray-600 hover:text-blue-600 transition-colors">About</button>
              <button onClick={() => onNavigate('resources')} className="text-gray-600 hover:text-blue-600 transition-colors">Resources</button>
              <button onClick={() => onNavigate('analytics')} className="text-gray-600 hover:text-blue-600 transition-colors">Analytics</button>
              <Button onClick={() => onNavigate('auth')} variant="outline" className="border-blue-200 text-blue-600 hover:bg-blue-50">
                Login
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-purple-600 to-blue-800 text-white">
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <Badge className="mb-6 bg-white/20 text-white border-white/30 hover:bg-white/30">
              🇮🇳 Government of India Initiative
            </Badge>
            <h1 className="mb-6 max-w-4xl mx-auto leading-tight">
              Find Your Perfect Career Path with AI-Powered Guidance
            </h1>
            <p className="mb-8 max-w-2xl mx-auto text-blue-100 text-lg">
              Join thousands of students discovering their ideal stream, courses, and colleges through personalized AI recommendations
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={() => onNavigate('auth')}
                size="lg"
                className="bg-white text-blue-600 hover:bg-blue-50 transition-all duration-300 transform hover:scale-105"
              >
                Start Your Journey
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                onClick={() => onNavigate('about')}
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-blue-600 transition-all duration-300"
              >
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-2">
                  <div className="p-3 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg">
                    {stat.icon}
                  </div>
                </div>
                <div className="text-2xl mb-1 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-gray-600 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Powerful Features for Your Success
            </h2>
            <p className="max-w-2xl mx-auto text-gray-600">
              Our AI-powered platform provides comprehensive guidance to help you make informed decisions about your future
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105 bg-white/80 backdrop-blur-sm">
                <CardHeader className="text-center pb-4">
                  <div className="flex justify-center mb-4">
                    <div className="p-3 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg">
                      {feature.icon}
                    </div>
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-center text-gray-600">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Success Stories
            </h2>
            <p className="max-w-2xl mx-auto text-gray-600">
              Hear from students, parents, and educators who found their path with EduSarthi
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-0 shadow-lg bg-gradient-to-br from-blue-50 to-purple-50">
                <CardContent className="p-6">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="mb-4 text-gray-700">"{testimonial.content}"</p>
                  <div>
                    <div className="text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-600">{testimonial.role}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="mb-6">Ready to Discover Your Future?</h2>
          <p className="mb-8 text-blue-100 text-lg">
            Take our AI-powered aptitude quiz and get personalized career recommendations in just 10 minutes
          </p>
          <Button 
            onClick={() => onNavigate('auth')}
            size="lg"
            className="bg-white text-blue-600 hover:bg-blue-50 transition-all duration-300 transform hover:scale-105"
          >
            Take the Quiz Now
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <GraduationCap className="h-5 w-5 text-white" />
                </div>
                <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">EduSarthi</span>
              </div>
              <p className="text-gray-400 text-sm">
                Empowering students with AI-driven career guidance and educational opportunities.
              </p>
            </div>
            <div>
              <h4 className="mb-4">Platform</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><button onClick={() => onNavigate('resources')} className="hover:text-white transition-colors">Resources</button></li>
                <li><button onClick={() => onNavigate('colleges')} className="hover:text-white transition-colors">College Finder</button></li>
                <li><button onClick={() => onNavigate('analytics')} className="hover:text-white transition-colors">Analytics</button></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><button onClick={() => onNavigate('about')} className="hover:text-white transition-colors">About Us</button></li>
                <li><button className="hover:text-white transition-colors">Help Center</button></li>
                <li><button className="hover:text-white transition-colors">Contact</button></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><button className="hover:text-white transition-colors">Privacy Policy</button></li>
                <li><button className="hover:text-white transition-colors">Terms of Service</button></li>
                <li><button className="hover:text-white transition-colors">Data Protection</button></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2024 EduSarthi. A Government of India Initiative. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}