import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { 
  GraduationCap, 
  TrendingUp, 
  MapPin, 
  DollarSign, 
  Clock, 
  Star,
  ArrowRight,
  Brain,
  Target,
  Award,
  BookOpen
} from 'lucide-react';
import { Page, UserProfile, QuizResult } from '../App';

interface RecommendationsPageProps {
  user: UserProfile | null;
  result: QuizResult | null;
  onNavigate: (page: Page) => void;
}

export function RecommendationsPage({ user, result, onNavigate }: RecommendationsPageProps) {
  if (!result || !user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <h2>No results found</h2>
          <Button onClick={() => onNavigate('quiz')} className="mt-4">
            Take Quiz Again
          </Button>
        </div>
      </div>
    );
  }

  const careerJobs = {
    'Science (PCM)': [
      { title: 'Software Engineer', salary: '₹8-15 LPA', growth: 95 },
      { title: 'Data Scientist', salary: '₹10-20 LPA', growth: 88 },
      { title: 'Mechanical Engineer', salary: '₹6-12 LPA', growth: 75 },
      { title: 'Research Scientist', salary: '₹7-18 LPA', growth: 82 }
    ],
    'Science (PCB)': [
      { title: 'Doctor (MBBS)', salary: '₹10-25 LPA', growth: 92 },
      { title: 'Pharmacist', salary: '₹4-8 LPA', growth: 78 },
      { title: 'Biotechnologist', salary: '₹5-12 LPA', growth: 85 },
      { title: 'Medical Researcher', salary: '₹8-15 LPA', growth: 80 }
    ],
    'Arts/Humanities': [
      { title: 'Content Writer', salary: '₹3-8 LPA', growth: 88 },
      { title: 'Psychologist', salary: '₹5-15 LPA', growth: 75 },
      { title: 'Journalist', salary: '₹4-12 LPA', growth: 70 },
      { title: 'Digital Marketer', salary: '₹4-10 LPA', growth: 92 }
    ],
    'Commerce': [
      { title: 'Chartered Accountant', salary: '₹8-20 LPA', growth: 85 },
      { title: 'Investment Banker', salary: '₹12-30 LPA', growth: 90 },
      { title: 'Business Analyst', salary: '₹6-15 LPA', growth: 88 },
      { title: 'Marketing Manager', salary: '₹7-18 LPA', growth: 82 }
    ]
  };

  const currentJobs = careerJobs[result.stream as keyof typeof careerJobs] || careerJobs['Science (PCM)'];

  const getStreamColor = (stream: string) => {
    if (stream.includes('PCM')) return 'from-blue-500 to-cyan-500';
    if (stream.includes('PCB')) return 'from-green-500 to-emerald-500';
    if (stream.includes('Arts')) return 'from-purple-500 to-pink-500';
    return 'from-orange-500 to-red-500';
  };

  const getPersonalityIcon = (personality: string) => {
    return personality.includes('Analytical') ? <Brain className="h-5 w-5" /> : <Target className="h-5 w-5" />;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-blue-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Award className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-lg bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Your Career Roadmap
                </h1>
                <p className="text-sm text-gray-600">Personalized recommendations for {user.name}</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button onClick={() => onNavigate('colleges')} variant="outline">
                Find Colleges
              </Button>
              <Button onClick={() => onNavigate('notifications')}>
                View Notifications
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Results Header with Confetti */}
        <div className="text-center mb-12 relative">
          {/* Confetti Animation */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {[...Array(30)].map((_, i) => (
              <div
                key={i}
                className={`absolute w-3 h-3 animate-bounce ${
                  i % 4 === 0 ? 'bg-yellow-400' : 
                  i % 4 === 1 ? 'bg-blue-400' :
                  i % 4 === 2 ? 'bg-purple-400' : 'bg-green-400'
                }`}
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 50}%`,
                  animationDelay: `${Math.random() * 2}s`,
                  animationDuration: `${2 + Math.random()}s`
                }}
              />
            ))}
          </div>
          
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-full mb-6 animate-pulse">
            <Award className="h-10 w-10 text-white" />
          </div>
          <h2 className="mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            🎉 Congratulations, {user.name}! Your Perfect Match Found
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Based on your aptitude assessment, we've identified your ideal academic stream and career paths with <span className="text-green-600 font-semibold">94% accuracy</span>. You're all set for success!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Results */}
          <div className="lg:col-span-2 space-y-8">
            {/* Recommended Stream */}
            <Card className="border-0 shadow-xl bg-white/95 backdrop-blur-sm overflow-hidden">
              <div className={`h-2 bg-gradient-to-r ${getStreamColor(result.stream)}`}></div>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`p-3 rounded-lg bg-gradient-to-r ${getStreamColor(result.stream)} text-white`}>
                      <GraduationCap className="h-6 w-6" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">Recommended Stream</CardTitle>
                      <CardDescription>Best match for your interests and skills</CardDescription>
                    </div>
                  </div>
                  <Badge className={`bg-gradient-to-r ${getStreamColor(result.stream)} text-white border-0 text-lg px-4 py-2`}>
                    94% Match
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-center py-6">
                  <h3 className={`text-3xl mb-4 bg-gradient-to-r ${getStreamColor(result.stream)} bg-clip-text text-transparent`}>
                    {result.stream}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    This stream aligns perfectly with your analytical thinking, problem-solving skills, and career aspirations.
                  </p>
                  <div className="flex justify-center space-x-4 text-sm">
                    <div className="flex items-center space-x-1 text-green-600">
                      <TrendingUp className="h-4 w-4" />
                      <span>High Growth</span>
                    </div>
                    <div className="flex items-center space-x-1 text-blue-600">
                      <DollarSign className="h-4 w-4" />
                      <span>Good Salary</span>
                    </div>
                    <div className="flex items-center space-x-1 text-purple-600">
                      <Star className="h-4 w-4" />
                      <span>High Demand</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recommended Courses */}
            <Card className="border-0 shadow-xl bg-white/95 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-3 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg">
                    <BookOpen className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <CardTitle>Recommended Courses</CardTitle>
                    <CardDescription>Top courses that match your profile</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {result.courses.map((course, index) => (
                    <div key={index} className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-all duration-300 hover:border-blue-300">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-gray-900">{course}</h4>
                        <Star className="h-4 w-4 text-yellow-500 fill-current" />
                      </div>
                      <p className="text-sm text-gray-600 mb-3">
                        {index === 0 ? "Highest recommended based on your profile" : 
                         index === 1 ? "Great alternative with similar scope" :
                         "Good option with diverse opportunities"}
                      </p>
                      <div className="flex justify-between text-sm">
                        <span className="text-green-600">High Demand</span>
                        <span className="text-blue-600">₹{index === 0 ? '8-20' : index === 1 ? '6-15' : '5-12'} LPA</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Career Path Visualization */}
            <Card className="border-0 shadow-xl bg-white/95 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-3 bg-gradient-to-br from-green-100 to-emerald-100 rounded-lg">
                    <MapPin className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <CardTitle>Your Career Journey</CardTitle>
                    <CardDescription>Step-by-step path to your dream career</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {result.careerPath[0].split(' → ').map((step, index) => (
                    <div key={index} className="flex items-center space-x-4">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm
                        ${index === 0 ? 'bg-blue-500' : 
                          index === 1 ? 'bg-purple-500' :
                          index === 2 ? 'bg-green-500' :
                          index === 3 ? 'bg-orange-500' : 'bg-red-500'}`}>
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-gray-900">{step}</div>
                        <div className="text-sm text-gray-600">
                          {index === 0 ? "Complete 12th grade with required subjects" :
                           index === 1 ? "Pursue undergraduate degree" :
                           index === 2 ? "Start your career in the field" :
                           index === 3 ? "Advance to leadership roles" :
                           "Reach executive positions"}
                        </div>
                      </div>
                      <div className="text-sm text-gray-500">
                        {index === 0 ? "1 year" :
                         index === 1 ? "3-4 years" :
                         index === 2 ? "2-3 years" :
                         index === 3 ? "5-7 years" :
                         "10+ years"}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Personality Insights */}
            <Card className="border-0 shadow-xl bg-white/95 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-gradient-to-br from-purple-100 to-pink-100 rounded-lg">
                    {getPersonalityIcon(result.personality)}
                  </div>
                  <div>
                    <CardTitle className="text-lg">Personality Type</CardTitle>
                    <CardDescription className="text-sm">{result.personality}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Analytical Skills</span>
                      <span>92%</span>
                    </div>
                    <Progress value={92} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Problem Solving</span>
                      <span>88%</span>
                    </div>
                    <Progress value={88} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Leadership</span>
                      <span>75%</span>
                    </div>
                    <Progress value={75} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Creativity</span>
                      <span>70%</span>
                    </div>
                    <Progress value={70} className="h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Top Job Opportunities */}
            <Card className="border-0 shadow-xl bg-white/95 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-lg">Top Job Opportunities</CardTitle>
                <CardDescription>Based on your stream choice</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {currentJobs.map((job, index) => (
                    <div key={index} className="p-3 border border-gray-200 rounded-lg">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-medium text-sm">{job.title}</h4>
                        <Badge variant="outline" className="text-xs">
                          {job.growth}% Growth
                        </Badge>
                      </div>
                      <div className="text-sm text-gray-600">{job.salary}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="border-0 shadow-xl bg-white/95 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-lg">Next Steps</CardTitle>
                <CardDescription>What you should do now</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button 
                  onClick={() => onNavigate('colleges')}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 flex items-center justify-between"
                >
                  <span>Find Colleges</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button 
                  onClick={() => onNavigate('voice-mentor')}
                  variant="outline" 
                  className="w-full flex items-center justify-between"
                >
                  <span>🎤 Voice Mentor (हिंदी)</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button 
                  onClick={() => onNavigate('career-map')}
                  variant="outline" 
                  className="w-full flex items-center justify-between"
                >
                  <span>Interactive Career Map</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button 
                  onClick={() => onNavigate('resources')}
                  variant="outline" 
                  className="w-full flex items-center justify-between"
                >
                  <span>Study Resources</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button 
                  onClick={() => onNavigate('notifications')}
                  variant="outline" 
                  className="w-full flex items-center justify-between"
                >
                  <span>Admission Alerts</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}