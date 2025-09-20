import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Bell, 
  Calendar, 
  DollarSign, 
  GraduationCap, 
  Clock, 
  AlertCircle,
  CheckCircle,
  Star,
  ExternalLink,
  Settings,
  Filter
} from 'lucide-react';
import { Page, UserProfile } from '../App';

interface NotificationsCenterProps {
  user: UserProfile | null;
  onNavigate: (page: Page) => void;
}

interface Notification {
  id: number;
  type: 'admission' | 'scholarship' | 'counseling' | 'exam' | 'result';
  title: string;
  description: string;
  date: string;
  deadline?: string;
  priority: 'high' | 'medium' | 'low';
  isRead: boolean;
  action?: {
    label: string;
    url: string;
  };
  college?: string;
  amount?: string;
}

export function NotificationsCenter({ user, onNavigate }: NotificationsCenterProps) {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 1,
      type: 'admission',
      title: 'IIT Delhi Admissions Open',
      description: 'Applications for B.Tech programs are now open. Don\'t miss this opportunity to join India\'s premier technical institute.',
      date: '2024-01-15',
      deadline: '2024-03-15',
      priority: 'high',
      isRead: false,
      college: 'IIT Delhi',
      action: {
        label: 'Apply Now',
        url: '#'
      }
    },
    {
      id: 2,
      type: 'scholarship',
      title: 'Merit Scholarship Available',
      description: 'Government of India Merit Scholarship for Science stream students. Up to ₹2 lakhs per year.',
      date: '2024-01-14',
      deadline: '2024-02-28',
      priority: 'high',
      isRead: false,
      amount: '₹2,00,000',
      action: {
        label: 'Apply for Scholarship',
        url: '#'
      }
    },
    {
      id: 3,
      type: 'exam',
      title: 'JEE Main 2024 Registration',
      description: 'Joint Entrance Examination (Main) registration has started. Register before the deadline.',
      date: '2024-01-13',
      deadline: '2024-02-10',
      priority: 'high',
      isRead: true,
      action: {
        label: 'Register Now',
        url: '#'
      }
    },
    {
      id: 4,
      type: 'counseling',
      title: 'NEET Counseling Schedule',
      description: 'NEET 2024 counseling schedule announced. Check your counseling dates and required documents.',
      date: '2024-01-12',
      deadline: '2024-01-25',
      priority: 'medium',
      isRead: false,
      action: {
        label: 'Check Schedule',
        url: '#'
      }
    },
    {
      id: 5,
      type: 'result',
      title: 'Board Results Declared',
      description: 'CBSE Class 12 results have been declared. Check your results and download your certificate.',
      date: '2024-01-11',
      priority: 'medium',
      isRead: true,
      action: {
        label: 'Check Results',
        url: '#'
      }
    },
    {
      id: 6,
      type: 'admission',
      title: 'Delhi University Admissions',
      description: 'DU Cut-off list released for various courses. Check if you qualify for your preferred college.',
      date: '2024-01-10',
      deadline: '2024-02-05',
      priority: 'medium',
      isRead: false,
      college: 'Delhi University',
      action: {
        label: 'Check Cut-offs',
        url: '#'
      }
    },
    {
      id: 7,
      type: 'scholarship',
      title: 'SC/ST Scholarship Scheme',
      description: 'Post-matric scholarship scheme for SC/ST students. Apply before the deadline.',
      date: '2024-01-09',
      deadline: '2024-03-31',
      priority: 'low',
      isRead: true,
      amount: '₹1,20,000',
      action: {
        label: 'Apply Now',
        url: '#'
      }
    },
    {
      id: 8,
      type: 'counseling',
      title: 'Engineering Counseling Updates',
      description: 'State engineering counseling process has been updated. New dates and procedures announced.',
      date: '2024-01-08',
      priority: 'low',
      isRead: false,
      action: {
        label: 'View Updates',
        url: '#'
      }
    }
  ]);

  const [activeTab, setActiveTab] = useState('all');

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'admission':
        return <GraduationCap className="h-5 w-5 text-blue-600" />;
      case 'scholarship':
        return <DollarSign className="h-5 w-5 text-green-600" />;
      case 'counseling':
        return <Calendar className="h-5 w-5 text-purple-600" />;
      case 'exam':
        return <AlertCircle className="h-5 w-5 text-orange-600" />;
      case 'result':
        return <CheckCircle className="h-5 w-5 text-emerald-600" />;
      default:
        return <Bell className="h-5 w-5 text-gray-600" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'border-l-red-500 bg-red-50';
      case 'medium':
        return 'border-l-yellow-500 bg-yellow-50';
      case 'low':
        return 'border-l-green-500 bg-green-50';
      default:
        return 'border-l-gray-500 bg-gray-50';
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'high':
        return <Badge className="bg-red-100 text-red-800 border-red-200">High Priority</Badge>;
      case 'medium':
        return <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">Medium</Badge>;
      case 'low':
        return <Badge className="bg-green-100 text-green-800 border-green-200">Low</Badge>;
      default:
        return null;
    }
  };

  const filterNotifications = (type: string) => {
    if (type === 'all') return notifications;
    return notifications.filter(notification => notification.type === type);
  };

  const markAsRead = (id: number) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === id 
          ? { ...notification, isRead: true }
          : notification
      )
    );
  };

  const getTabCount = (type: string) => {
    if (type === 'all') return notifications.length;
    return notifications.filter(n => n.type === type).length;
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  const isDeadlineNear = (deadline?: string) => {
    if (!deadline) return false;
    const deadlineDate = new Date(deadline);
    const today = new Date();
    const diffTime = deadlineDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 7 && diffDays > 0;
  };

  const filteredNotifications = filterNotifications(activeTab);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-blue-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center relative">
                <Bell className="h-6 w-6 text-white" />
                {unreadCount > 0 && (
                  <div className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                    {unreadCount}
                  </div>
                )}
              </div>
              <div>
                <h1 className="text-lg bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Notifications Center {user?.name && `- Hey ${user.name}! 👋`}
                </h1>
                <p className="text-sm text-gray-600">
                  Stay updated with admissions, scholarships, and exam notifications
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button onClick={() => onNavigate('colleges')} variant="outline">
                Find Colleges
              </Button>
              <Button onClick={() => onNavigate('recommendations')}>
                View Results
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Personalized Alert Banner */}
        {user && (
          <Card className="mb-8 border-0 shadow-lg bg-gradient-to-r from-green-500 to-emerald-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl mb-2">📱 WhatsApp & SMS Alerts Active!</h3>
                  <p className="text-green-100">Hey {user.name}, your B.Sc admissions open next week! We'll send you WhatsApp and SMS reminders.</p>
                </div>
                <div className="text-right">
                  <div className="text-sm opacity-90 mb-1">Connected Channels:</div>
                  <div className="flex space-x-2">
                    <Badge className="bg-white/20 text-white border-white/30">📱 WhatsApp</Badge>
                    <Badge className="bg-white/20 text-white border-white/30">📧 Email</Badge>
                    <Badge className="bg-white/20 text-white border-white/30">📲 SMS</Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="border-0 shadow-lg bg-white/95 backdrop-blur-sm">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Bell className="h-6 w-6 text-blue-600" />
              </div>
              <div className="text-2xl mb-1">{notifications.length}</div>
              <div className="text-sm text-gray-600">Total Notifications</div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-white/95 backdrop-blur-sm">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-red-100 to-red-200 rounded-lg flex items-center justify-center mx-auto mb-3">
                <AlertCircle className="h-6 w-6 text-red-600" />
              </div>
              <div className="text-2xl mb-1">{unreadCount}</div>
              <div className="text-sm text-gray-600">Unread</div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-white/95 backdrop-blur-sm">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-green-100 to-green-200 rounded-lg flex items-center justify-center mx-auto mb-3">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
              <div className="text-2xl mb-1">{notifications.filter(n => n.type === 'scholarship').length}</div>
              <div className="text-sm text-gray-600">Scholarships</div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-white/95 backdrop-blur-sm">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-purple-200 rounded-lg flex items-center justify-center mx-auto mb-3">
                <GraduationCap className="h-6 w-6 text-purple-600" />
              </div>
              <div className="text-2xl mb-1">{notifications.filter(n => n.type === 'admission').length}</div>
              <div className="text-sm text-gray-600">Admissions</div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Card className="border-0 shadow-xl bg-white/95 backdrop-blur-sm">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-xl">All Notifications</CardTitle>
                <CardDescription>Stay updated with the latest opportunities and deadlines</CardDescription>
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm">
                  <Settings className="h-4 w-4 mr-2" />
                  Settings
                </Button>
                <Button variant="outline" size="sm">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
              </div>
            </div>
          </CardHeader>

          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-6 mb-6">
                <TabsTrigger value="all" className="flex items-center space-x-1">
                  <span>All</span>
                  <Badge variant="secondary" className="text-xs">
                    {getTabCount('all')}
                  </Badge>
                </TabsTrigger>
                <TabsTrigger value="admission" className="flex items-center space-x-1">
                  <span>Admissions</span>
                  <Badge variant="secondary" className="text-xs">
                    {getTabCount('admission')}
                  </Badge>
                </TabsTrigger>
                <TabsTrigger value="scholarship" className="flex items-center space-x-1">
                  <span>Scholarships</span>
                  <Badge variant="secondary" className="text-xs">
                    {getTabCount('scholarship')}
                  </Badge>
                </TabsTrigger>
                <TabsTrigger value="exam" className="flex items-center space-x-1">
                  <span>Exams</span>
                  <Badge variant="secondary" className="text-xs">
                    {getTabCount('exam')}
                  </Badge>
                </TabsTrigger>
                <TabsTrigger value="counseling" className="flex items-center space-x-1">
                  <span>Counseling</span>
                  <Badge variant="secondary" className="text-xs">
                    {getTabCount('counseling')}
                  </Badge>
                </TabsTrigger>
                <TabsTrigger value="result" className="flex items-center space-x-1">
                  <span>Results</span>
                  <Badge variant="secondary" className="text-xs">
                    {getTabCount('result')}
                  </Badge>
                </TabsTrigger>
              </TabsList>

              <TabsContent value={activeTab}>
                <div className="space-y-4">
                  {filteredNotifications.map((notification) => (
                    <Card 
                      key={notification.id} 
                      className={`border-l-4 transition-all duration-300 hover:shadow-md cursor-pointer
                        ${getPriorityColor(notification.priority)}
                        ${!notification.isRead ? 'bg-blue-50' : 'bg-white'}
                      `}
                      onClick={() => markAsRead(notification.id)}
                    >
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between">
                          <div className="flex space-x-4 flex-1">
                            <div className="flex-shrink-0">
                              {getNotificationIcon(notification.type)}
                            </div>
                            
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center space-x-2 mb-2">
                                <h4 className={`text-lg ${!notification.isRead ? 'font-semibold' : 'font-medium'}`}>
                                  {notification.title}
                                </h4>
                                {!notification.isRead && (
                                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                                )}
                              </div>
                              
                              <p className="text-gray-600 mb-3">
                                {notification.description}
                              </p>
                              
                              <div className="flex items-center space-x-4 text-sm text-gray-500">
                                <div className="flex items-center space-x-1">
                                  <Clock className="h-3 w-3" />
                                  <span>{formatDate(notification.date)}</span>
                                </div>
                                
                                {notification.deadline && (
                                  <div className={`flex items-center space-x-1 ${
                                    isDeadlineNear(notification.deadline) ? 'text-red-600' : ''
                                  }`}>
                                    <Calendar className="h-3 w-3" />
                                    <span>Deadline: {formatDate(notification.deadline)}</span>
                                    {isDeadlineNear(notification.deadline) && (
                                      <Badge className="bg-red-100 text-red-800 text-xs">
                                        Due Soon
                                      </Badge>
                                    )}
                                  </div>
                                )}
                                
                                {notification.college && (
                                  <div className="flex items-center space-x-1">
                                    <GraduationCap className="h-3 w-3" />
                                    <span>{notification.college}</span>
                                  </div>
                                )}
                                
                                {notification.amount && (
                                  <div className="flex items-center space-x-1 text-green-600">
                                    <DollarSign className="h-3 w-3" />
                                    <span>{notification.amount}</span>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex flex-col items-end space-y-2">
                            {getPriorityBadge(notification.priority)}
                            
                            {notification.action && (
                              <Button size="sm" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                                {notification.action.label}
                                <ExternalLink className="h-3 w-3 ml-1" />
                              </Button>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                  
                  {filteredNotifications.length === 0 && (
                    <div className="text-center py-12">
                      <Bell className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg mb-2 text-gray-900">No notifications found</h3>
                      <p className="text-gray-600">
                        {activeTab === 'all' 
                          ? "You're all caught up! No new notifications at the moment."
                          : `No ${activeTab} notifications available.`
                        }
                      </p>
                    </div>
                  )}
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}