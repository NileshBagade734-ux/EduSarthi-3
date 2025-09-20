import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { 
  GraduationCap, 
  Users, 
  Target, 
  Award, 
  Mail, 
  Phone, 
  MapPin,
  Heart,
  Brain,
  Shield,
  Globe,
  TrendingUp,
  CheckCircle,
  Star,
  BookOpen,
  Lightbulb
} from 'lucide-react';
import { Page } from '../App';

interface AboutPageProps {
  onNavigate: (page: Page) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const teamMembers = [
    {
      name: "Dr. Priya Sharma",
      role: "Chief Technology Officer",
      bio: "AI researcher with 15+ years in educational technology",
      image: "/team-1.jpg"
    },
    {
      name: "Rajesh Kumar",
      role: "Head of Product",
      bio: "Former educator turned product expert, passionate about student success",
      image: "/team-2.jpg"
    },
    {
      name: "Prof. Meena Singh",
      role: "Educational Director",
      bio: "Career counseling expert with 20 years of experience",
      image: "/team-3.jpg"
    },
    {
      name: "Amit Patel",
      role: "Engineering Lead",
      bio: "Full-stack developer committed to building scalable educational platforms",
      image: "/team-4.jpg"
    }
  ];

  const milestones = [
    {
      year: "2023",
      title: "Project Launch",
      description: "EduSarthi initiative launched under Digital India program"
    },
    {
      year: "2023",
      title: "AI Development",
      description: "Advanced AI recommendation engine developed and tested"
    },
    {
      year: "2024",
      title: "Pilot Program",
      description: "Successful pilot with 10,000 students across 5 states"
    },
    {
      year: "2024",
      title: "National Rollout",
      description: "Platform expanded to all states with 1000+ partner colleges"
    }
  ];

  const features = [
    {
      icon: <Brain className="h-8 w-8 text-blue-600" />,
      title: "AI-Powered Recommendations",
      description: "Advanced machine learning algorithms analyze your responses to provide personalized career guidance."
    },
    {
      icon: <Shield className="h-8 w-8 text-green-600" />,
      title: "Government Verified",
      description: "Official Government of India initiative ensuring credibility and reliability of all recommendations."
    },
    {
      icon: <Globe className="h-8 w-8 text-purple-600" />,
      title: "Pan-India Coverage",
      description: "Comprehensive database of colleges and courses across all states and union territories."
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-orange-600" />,
      title: "Real-time Updates",
      description: "Live notifications about admission deadlines, scholarship opportunities, and counseling schedules."
    }
  ];

  const achievements = [
    { label: "Students Guided", value: "78,500+", icon: <Users className="h-5 w-5" /> },
    { label: "Partner Colleges", value: "1,247", icon: <GraduationCap className="h-5 w-5" /> },
    { label: "Success Rate", value: "94.8%", icon: <Target className="h-5 w-5" /> },
    { label: "States Covered", value: "28+", icon: <MapPin className="h-5 w-5" /> }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-blue-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <GraduationCap className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-lg bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  About EduSarthi
                </h1>
                <p className="text-sm text-gray-600">Empowering students with AI-driven career guidance</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button onClick={() => onNavigate('resources')} variant="outline">
                Resources
              </Button>
              <Button onClick={() => onNavigate('landing')}>
                Back to Home
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-blue-600 via-purple-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge className="mb-6 bg-white/20 text-white border-white/30">
            🇮🇳 Government of India Initiative
          </Badge>
          <h1 className="mb-6 max-w-4xl mx-auto">
            Transforming Career Guidance Through Technology
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8">
            EduSarthi is a revolutionary AI-powered platform designed to democratize career guidance and educational opportunities across India, ensuring every student finds their perfect path to success.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button onClick={() => onNavigate('landing')} size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
              Get Started
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
              Watch Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-50 to-blue-100">
              <CardHeader>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-3 bg-blue-600 rounded-lg">
                    <Target className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-2xl text-blue-900">Our Mission</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-blue-800 leading-relaxed">
                  To provide every Indian student with personalized, AI-driven career guidance that empowers them to make informed decisions about their educational journey and professional future, regardless of their geographical location or socio-economic background.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-gradient-to-br from-purple-50 to-purple-100">
              <CardHeader>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-3 bg-purple-600 rounded-lg">
                    <Lightbulb className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-2xl text-purple-900">Our Vision</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-purple-800 leading-relaxed">
                  To become India's most trusted and comprehensive career guidance platform, bridging the gap between students' aspirations and opportunities, and contributing to a skilled and educated workforce that drives national growth.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Our Impact
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Since our launch, we've made a significant impact on students' lives across India
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <Card key={index} className="border-0 shadow-lg bg-white text-center">
                <CardContent className="p-6">
                  <div className="flex justify-center mb-3">
                    <div className="p-3 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg">
                      {achievement.icon}
                    </div>
                  </div>
                  <div className="text-2xl mb-1 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    {achievement.value}
                  </div>
                  <div className="text-sm text-gray-600">{achievement.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              What Makes Us Different
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our platform combines cutting-edge technology with educational expertise to deliver unparalleled career guidance
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg">
                      {feature.icon}
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Our Journey
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Key milestones in our mission to revolutionize career guidance in India
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-blue-600 to-purple-600"></div>
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div key={index} className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8'}`}>
                    <Card className="border-0 shadow-lg bg-white">
                      <CardContent className="p-6">
                        <Badge className="mb-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                          {milestone.year}
                        </Badge>
                        <h4 className="text-lg mb-2">{milestone.title}</h4>
                        <p className="text-gray-600">{milestone.description}</p>
                      </CardContent>
                    </Card>
                  </div>
                  <div className="relative z-10">
                    <div className="w-4 h-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full border-4 border-white shadow-lg"></div>
                  </div>
                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Our Team
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Meet the passionate experts behind EduSarthi's success
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 text-center">
                <CardContent className="p-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Users className="h-10 w-10 text-blue-600" />
                  </div>
                  <h4 className="text-lg mb-1">{member.name}</h4>
                  <p className="text-blue-600 mb-3">{member.role}</p>
                  <p className="text-sm text-gray-600">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Government Partnership */}
      <section className="py-16 bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="border-0 shadow-xl bg-white">
            <CardContent className="p-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div>
                  <Badge className="mb-4 bg-green-100 text-green-800 border-green-200">
                    🇮🇳 Government Partnership
                  </Badge>
                  <h3 className="text-2xl mb-4 text-gray-900">
                    Official Government of India Initiative
                  </h3>
                  <p className="text-gray-600 mb-6">
                    EduSarthi is proudly developed under the Digital India program in collaboration with the Ministry of Education and Ministry of Electronics & Information Technology. Our platform aligns with national education policies and ensures quality, accessibility, and reliability.
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      <span className="text-gray-700">Ministry of Education approved</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      <span className="text-gray-700">AICTE recognized partnerships</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      <span className="text-gray-700">Data protection compliant</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      <span className="text-gray-700">Regular quality audits</span>
                    </div>
                  </div>
                </div>
                <div className="text-center">
                  <div className="inline-flex items-center space-x-4 p-6 bg-gradient-to-r from-green-100 to-emerald-100 rounded-lg">
                    <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center">
                      <Shield className="h-8 w-8 text-white" />
                    </div>
                    <div className="text-left">
                      <div className="text-2xl text-green-800">Verified</div>
                      <div className="text-sm text-green-600">Government Initiative</div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="mb-4">Get in Touch</h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Have questions or need support? We're here to help you on your educational journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg bg-gray-800 text-white">
              <CardContent className="p-6 text-center">
                <Mail className="h-8 w-8 text-blue-400 mx-auto mb-4" />
                <h4 className="text-lg mb-2">Email Support</h4>
                <p className="text-gray-300 mb-4">Get help via email</p>
                <Button variant="outline" className="border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-white">
                  support@edusarthi.gov.in
                </Button>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-gray-800 text-white">
              <CardContent className="p-6 text-center">
                <Phone className="h-8 w-8 text-green-400 mx-auto mb-4" />
                <h4 className="text-lg mb-2">Phone Support</h4>
                <p className="text-gray-300 mb-4">Call us for immediate help</p>
                <Button variant="outline" className="border-green-400 text-green-400 hover:bg-green-400 hover:text-white">
                  1800-XXX-XXXX
                </Button>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-gray-800 text-white">
              <CardContent className="p-6 text-center">
                <MapPin className="h-8 w-8 text-purple-400 mx-auto mb-4" />
                <h4 className="text-lg mb-2">Office Location</h4>
                <p className="text-gray-300 mb-4">Visit our headquarters</p>
                <Button variant="outline" className="border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-white">
                  New Delhi, India
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <GraduationCap className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              EduSarthi
            </span>
          </div>
          <p className="text-gray-400 text-sm">
            © 2024 EduSarthi. A Government of India Initiative. All rights reserved.
          </p>
          <p className="text-gray-500 text-xs mt-2">
            Developed under Digital India Program | Ministry of Education & MEITY
          </p>
        </div>
      </footer>
    </div>
  );
}