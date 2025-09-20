import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area
} from 'recharts';
import { 
  TrendingUp, 
  Users, 
  GraduationCap, 
  MapPin, 
  Award,
  BookOpen,
  Target,
  Calendar,
  Download,
  RefreshCw
} from 'lucide-react';
import { Page } from '../App';

interface AnalyticsDashboardProps {
  onNavigate: (page: Page) => void;
}

export function AnalyticsDashboard({ onNavigate }: AnalyticsDashboardProps) {
  const [selectedPeriod, setSelectedPeriod] = useState('6months');
  const [selectedState, setSelectedState] = useState('all');

  // Mock Analytics Data
  const enrollmentData = [
    { month: 'Jan', students: 4200, completed: 3800 },
    { month: 'Feb', students: 4800, completed: 4200 },
    { month: 'Mar', students: 5200, completed: 4600 },
    { month: 'Apr', students: 4900, completed: 4400 },
    { month: 'May', students: 5800, completed: 5200 },
    { month: 'Jun', students: 6200, completed: 5600 },
  ];

  const streamDistribution = [
    { name: 'Science (PCM)', value: 42, color: '#3B82F6' },
    { name: 'Science (PCB)', value: 28, color: '#10B981' },
    { name: 'Commerce', value: 20, color: '#F59E0B' },
    { name: 'Arts/Humanities', value: 10, color: '#8B5CF6' },
  ];

  const stateWiseData = [
    { state: 'Delhi', students: 12500, colleges: 145, adoption: 85 },
    { state: 'Maharashtra', students: 18200, colleges: 220, adoption: 78 },
    { state: 'Karnataka', students: 15800, colleges: 180, adoption: 82 },
    { state: 'Tamil Nadu', students: 14200, colleges: 165, adoption: 80 },
    { state: 'West Bengal', students: 11800, colleges: 140, adoption: 75 },
    { state: 'Gujarat', students: 10500, colleges: 125, adoption: 88 },
  ];

  const performanceMetrics = [
    { month: 'Jan', accuracy: 88, satisfaction: 92, completion: 85 },
    { month: 'Feb', accuracy: 90, satisfaction: 94, completion: 87 },
    { month: 'Mar', accuracy: 92, satisfaction: 95, completion: 89 },
    { month: 'Apr', accuracy: 91, satisfaction: 93, completion: 88 },
    { month: 'May', accuracy: 94, satisfaction: 96, completion: 91 },
    { month: 'Jun', accuracy: 95, satisfaction: 97, completion: 93 },
  ];

  const careersData = [
    { career: 'Engineering', recommended: 2400, placed: 2100 },
    { career: 'Medical', recommended: 1800, placed: 1650 },
    { career: 'Business', recommended: 1200, placed: 1080 },
    { career: 'Arts & Design', recommended: 800, placed: 720 },
    { career: 'Law', recommended: 600, placed: 540 },
    { career: 'Teaching', recommended: 900, placed: 810 },
  ];

  const kpiData = [
    {
      title: 'Total Students Guided',
      value: '78,500',
      change: '+12.5%',
      trend: 'up',
      icon: <Users className="h-6 w-6 text-blue-600" />
    },
    {
      title: 'Quiz Completion Rate',
      value: '89.2%',
      change: '+2.3%',
      trend: 'up',
      icon: <Target className="h-6 w-6 text-green-600" />
    },
    {
      title: 'College Partnerships',
      value: '1,247',
      change: '+8.1%',
      trend: 'up',
      icon: <GraduationCap className="h-6 w-6 text-purple-600" />
    },
    {
      title: 'Average Accuracy',
      value: '94.8%',
      change: '+1.2%',
      trend: 'up',
      icon: <Award className="h-6 w-6 text-orange-600" />
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-blue-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <BarChart className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-lg bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Analytics Dashboard
                </h1>
                <p className="text-sm text-gray-600">EduSarthi Platform Insights & Performance</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1month">1 Month</SelectItem>
                  <SelectItem value="3months">3 Months</SelectItem>
                  <SelectItem value="6months">6 Months</SelectItem>
                  <SelectItem value="1year">1 Year</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button variant="outline" size="sm">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
              <Button onClick={() => onNavigate('landing')}>
                Back to Home
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Admin Note */}
        <Card className="mb-8 border-0 shadow-lg bg-gradient-to-r from-amber-500 to-orange-500 text-white">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <Award className="h-6 w-6" />
              <div>
                <h3 className="text-lg">Admin Dashboard</h3>
                <p className="text-sm opacity-90">
                  Comprehensive analytics for EduSarthi platform performance and student outcomes
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Key Performance Indicators */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {kpiData.map((kpi, index) => (
            <Card key={index} className="border-0 shadow-lg bg-white/95 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">{kpi.title}</p>
                    <p className="text-2xl mb-1">{kpi.value}</p>
                    <div className={`flex items-center text-sm ${
                      kpi.trend === 'up' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      <TrendingUp className="h-3 w-3 mr-1" />
                      <span>{kpi.change}</span>
                    </div>
                  </div>
                  <div className="p-3 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg">
                    {kpi.icon}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Analytics */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="students">Students</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
            <TabsTrigger value="geography">Geography</TabsTrigger>
            <TabsTrigger value="careers">Careers</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Enrollment Trends */}
              <Card className="border-0 shadow-lg bg-white/95 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TrendingUp className="h-5 w-5 text-blue-600" />
                    <span>Student Enrollment Trends</span>
                  </CardTitle>
                  <CardDescription>Monthly new registrations and quiz completions</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={enrollmentData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Area 
                        type="monotone" 
                        dataKey="students" 
                        stackId="1" 
                        stroke="#3B82F6" 
                        fill="#3B82F6" 
                        fillOpacity={0.6}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="completed" 
                        stackId="2" 
                        stroke="#10B981" 
                        fill="#10B981" 
                        fillOpacity={0.8}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Stream Distribution */}
              <Card className="border-0 shadow-lg bg-white/95 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <GraduationCap className="h-5 w-5 text-purple-600" />
                    <span>Stream Distribution</span>
                  </CardTitle>
                  <CardDescription>Popular stream choices among students</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={streamDistribution}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {streamDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="grid grid-cols-2 gap-4 mt-4">
                    {streamDistribution.map((item, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <div 
                          className="w-3 h-3 rounded-full" 
                          style={{ backgroundColor: item.color }}
                        ></div>
                        <span className="text-sm">{item.name}</span>
                        <Badge variant="outline">{item.value}%</Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="students" className="space-y-6">
            <Card className="border-0 shadow-lg bg-white/95 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Student Analytics</CardTitle>
                <CardDescription>Detailed insights into student behavior and outcomes</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={enrollmentData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="students" fill="#3B82F6" name="New Students" />
                    <Bar dataKey="completed" fill="#10B981" name="Completed Quiz" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="performance" className="space-y-6">
            <Card className="border-0 shadow-lg bg-white/95 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Platform Performance Metrics</CardTitle>
                <CardDescription>AI accuracy, user satisfaction, and completion rates</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart data={performanceMetrics}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis domain={[80, 100]} />
                    <Tooltip />
                    <Line 
                      type="monotone" 
                      dataKey="accuracy" 
                      stroke="#3B82F6" 
                      strokeWidth={3}
                      name="AI Accuracy (%)"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="satisfaction" 
                      stroke="#10B981" 
                      strokeWidth={3}
                      name="User Satisfaction (%)"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="completion" 
                      stroke="#F59E0B" 
                      strokeWidth={3}
                      name="Completion Rate (%)"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="geography" className="space-y-6">
            <Card className="border-0 shadow-lg bg-white/95 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <MapPin className="h-5 w-5 text-green-600" />
                  <span>State-wise Adoption</span>
                </CardTitle>
                <CardDescription>Platform usage across different states</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {stateWiseData.map((state, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center">
                          <MapPin className="h-6 w-6 text-blue-600" />
                        </div>
                        <div>
                          <h4 className="font-medium">{state.state}</h4>
                          <div className="flex space-x-4 text-sm text-gray-600">
                            <span>{state.students.toLocaleString()} students</span>
                            <span>{state.colleges} colleges</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg text-green-600">{state.adoption}%</div>
                        <div className="text-sm text-gray-600">Adoption Rate</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="careers" className="space-y-6">
            <Card className="border-0 shadow-lg bg-white/95 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Career Outcomes</CardTitle>
                <CardDescription>Recommendations vs actual career placements</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={careersData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="career" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="recommended" fill="#3B82F6" name="Recommended" />
                    <Bar dataKey="placed" fill="#10B981" name="Successfully Placed" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Summary Stats */}
        <Card className="border-0 shadow-lg bg-white/95 backdrop-blur-sm mt-8">
          <CardHeader>
            <CardTitle>Platform Summary</CardTitle>
            <CardDescription>Overall impact and effectiveness of EduSarthi</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-6 bg-blue-50 rounded-lg">
                <div className="text-3xl text-blue-600 mb-2">89.2%</div>
                <div className="text-sm text-gray-600">Students found their recommendations helpful</div>
              </div>
              <div className="text-center p-6 bg-green-50 rounded-lg">
                <div className="text-3xl text-green-600 mb-2">76.8%</div>
                <div className="text-sm text-gray-600">Students enrolled in recommended courses</div>
              </div>
              <div className="text-center p-6 bg-purple-50 rounded-lg">
                <div className="text-3xl text-purple-600 mb-2">94.5%</div>
                <div className="text-sm text-gray-600">Accuracy of AI recommendations</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}