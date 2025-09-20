import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { 
  GraduationCap, 
  TrendingUp, 
  DollarSign, 
  Clock, 
  ArrowRight,
  Star,
  Award,
  Briefcase,
  Target
} from 'lucide-react';
import { Page, UserProfile, QuizResult } from '../App';

interface InteractiveCareerMapProps {
  user: UserProfile | null;
  result: QuizResult | null;
  onNavigate: (page: Page) => void;
}

export function InteractiveCareerMap({ user, result, onNavigate }: InteractiveCareerMapProps) {
  const [activeStream, setActiveStream] = useState(result?.stream || 'Science (PCM)');

  const careerPaths = {
    'Science (PCM)': [
      { title: 'B.Tech Computer Science', duration: '4 years', salary: '₹8-15 LPA', icon: <GraduationCap className="h-5 w-5" /> },
      { title: 'Software Engineer', duration: '2-3 years', salary: '₹8-15 LPA', icon: <Briefcase className="h-5 w-5" /> },
      { title: 'Senior Developer', duration: '5+ years', salary: '₹15-30 LPA', icon: <Award className="h-5 w-5" /> }
    ],
    'Science (PCB)': [
      { title: 'MBBS', duration: '5.5 years', salary: '₹6-12 LPA', icon: <GraduationCap className="h-5 w-5" /> },
      { title: 'Junior Doctor', duration: '2-3 years', salary: '₹6-12 LPA', icon: <Briefcase className="h-5 w-5" /> },
      { title: 'Specialist', duration: '3-5 years', salary: '₹15-40 LPA', icon: <Award className="h-5 w-5" /> }
    ],
    'Commerce': [
      { title: 'B.Com', duration: '3 years', salary: '₹3-6 LPA', icon: <GraduationCap className="h-5 w-5" /> },
      { title: 'Accountant', duration: '2-3 years', salary: '₹4-8 LPA', icon: <Briefcase className="h-5 w-5" /> },
      { title: 'CA/CPA', duration: '3-5 years', salary: '₹8-25 LPA', icon: <Award className="h-5 w-5" /> }
    ],
    'Arts/Humanities': [
      { title: 'B.A Psychology', duration: '3 years', salary: '₹3-5 LPA', icon: <GraduationCap className="h-5 w-5" /> },
      { title: 'Counselor', duration: '2-3 years', salary: '₹4-8 LPA', icon: <Briefcase className="h-5 w-5" /> },
      { title: 'Senior Psychologist', duration: '5+ years', salary: '₹8-20 LPA', icon: <Award className="h-5 w-5" /> }
    ]
  };

  const currentPath = careerPaths[activeStream as keyof typeof careerPaths] || careerPaths['Science (PCM)'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-blue-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
                <Target className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-lg bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                  Interactive Career Map {user?.name && `- ${user.name}'s Journey`}
                </h1>
                <p className="text-sm text-gray-600">Explore your career path from degree to dream job</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button onClick={() => onNavigate('recommendations')} variant="outline">
                Back to Results
              </Button>
              <Button onClick={() => onNavigate('colleges')}>
                Find Colleges
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stream Selector */}
        <Card className="mb-8 border-0 shadow-lg bg-white/95 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Select Your Stream to Explore Career Paths</CardTitle>
            <CardDescription>Choose a stream to see career progression from degree to professional roles</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {Object.keys(careerPaths).map((stream) => (
                <Button
                  key={stream}
                  variant={activeStream === stream ? "default" : "outline"}
                  className={`p-4 h-auto text-left ${
                    activeStream === stream 
                      ? "bg-gradient-to-r from-blue-600 to-purple-600" 
                      : "hover:bg-blue-50"
                  }`}
                  onClick={() => setActiveStream(stream)}
                >
                  <div className="font-medium">{stream}</div>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Career Path Flow */}
          <div className="lg:col-span-2">
            <Card className="border-0 shadow-xl bg-white/95 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Career Journey: {activeStream}</CardTitle>
                <CardDescription>Your pathway from education to professional success</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {currentPath.map((step, index) => (
                    <div key={index} className="relative">
                      {/* Connection Line */}
                      {index < currentPath.length - 1 && (
                        <div className="absolute left-6 top-12 w-px h-8 bg-gradient-to-b from-gray-300 to-gray-200"></div>
                      )}
                      
                      {/* Career Step */}
                      <div className="p-4 border-2 rounded-lg bg-white hover:border-blue-300 hover:shadow-lg transition-all duration-300">
                        <div className="flex items-start space-x-4">
                          <div className="p-3 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 text-white">
                            {step.icon}
                          </div>
                          
                          <div className="flex-1">
                            <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
                            
                            <div className="flex items-center space-x-4 text-sm">
                              <div className="flex items-center space-x-1">
                                <Clock className="h-4 w-4 text-gray-500" />
                                <span>{step.duration}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <DollarSign className="h-4 w-4 text-green-500" />
                                <span className="text-green-600 font-medium">{step.salary}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar Info */}
          <div className="space-y-6">
            {/* AI Future Prediction */}
            <Card className="border-0 shadow-xl bg-gradient-to-br from-purple-600 to-pink-600 text-white">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <TrendingUp className="h-5 w-5" />
                  <span>AI Future Prediction</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-purple-100 mb-4">
                  Based on market trends and job demand analysis:
                </p>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Star className="h-4 w-4 text-yellow-300" />
                    <span className="text-sm">Data Science jobs growing 35% annually</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Star className="h-4 w-4 text-yellow-300" />
                    <span className="text-sm">AI/ML engineers in highest demand</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Star className="h-4 w-4 text-yellow-300" />
                    <span className="text-sm">Healthcare professionals always needed</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="border-0 shadow-xl bg-white/95 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Take Action</CardTitle>
                <CardDescription>Ready to start your journey?</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button 
                  onClick={() => onNavigate('colleges')}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600"
                >
                  Find Colleges for {activeStream}
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
                <Button 
                  onClick={() => onNavigate('resources')}
                  variant="outline"
                  className="w-full"
                >
                  Study Materials & Prep
                </Button>
                <Button 
                  onClick={() => onNavigate('notifications')}
                  variant="outline"
                  className="w-full"
                >
                  Set Admission Alerts
                </Button>
              </CardContent>
            </Card>

            {/* Salary Trends */}
            <Card className="border-0 shadow-xl bg-white/95 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Salary Progression</CardTitle>
                <CardDescription>Average salaries in {activeStream}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Entry Level</span>
                    <span className="font-medium text-green-600">₹3-8 LPA</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Mid Level (3-5 years)</span>
                    <span className="font-medium text-green-600">₹8-18 LPA</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Senior Level (5+ years)</span>
                    <span className="font-medium text-green-600">₹18-40 LPA</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Executive Level</span>
                    <span className="font-medium text-green-600">₹40+ LPA</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}