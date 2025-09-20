import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  BookOpen, 
  Download, 
  ExternalLink, 
  Search, 
  Star, 
  Calendar,
  Users,
  FileText,
  Video,
  Headphones,
  Globe,
  Award,
  Target,
  TrendingUp,
  Heart,
  Eye
} from 'lucide-react';
import { Page } from '../App';

interface ResourcesPageProps {
  onNavigate: (page: Page) => void;
}

interface Resource {
  id: number;
  title: string;
  description: string;
  type: 'ebook' | 'video' | 'podcast' | 'article' | 'course' | 'scholarship';
  category: 'science' | 'arts' | 'commerce' | 'general' | 'exam-prep';
  url: string;
  author: string;
  rating: number;
  downloads: number;
  duration?: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  isFree: boolean;
  thumbnailUrl: string;
  publishedDate: string;
  tags: string[];
}

export function ResourcesPage({ onNavigate }: ResourcesPageProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [favorites, setFavorites] = useState<number[]>([]);

  const mockResources: Resource[] = [
    {
      id: 1,
      title: "Complete Physics for JEE Main & Advanced",
      description: "Comprehensive physics preparation material covering all topics with solved examples and practice questions.",
      type: 'ebook',
      category: 'science',
      url: '#',
      author: "Dr. Rajesh Kumar",
      rating: 4.8,
      downloads: 12500,
      level: 'intermediate',
      isFree: true,
      thumbnailUrl: "/physics-book.jpg",
      publishedDate: "2024-01-15",
      tags: ["JEE", "Physics", "Engineering"]
    },
    {
      id: 2,
      title: "NEET Biology Video Lectures",
      description: "40-hour comprehensive biology video course for NEET preparation with animations and diagrams.",
      type: 'video',
      category: 'science',
      url: '#',
      author: "Prof. Meera Singh",
      rating: 4.9,
      downloads: 8900,
      duration: "40 hours",
      level: 'intermediate',
      isFree: false,
      thumbnailUrl: "/biology-video.jpg",
      publishedDate: "2024-01-10",
      tags: ["NEET", "Biology", "Medical"]
    },
    {
      id: 3,
      title: "Business Studies for Class 12",
      description: "Complete business studies notes and case studies for CBSE Class 12 board examination.",
      type: 'ebook',
      category: 'commerce',
      url: '#',
      author: "CA Priya Sharma",
      rating: 4.6,
      downloads: 6700,
      level: 'beginner',
      isFree: true,
      thumbnailUrl: "/business-book.jpg",
      publishedDate: "2024-01-08",
      tags: ["CBSE", "Business", "Commerce"]
    },
    {
      id: 4,
      title: "Career Guidance Podcast Series",
      description: "Weekly podcast discussing various career options, industry trends, and success stories.",
      type: 'podcast',
      category: 'general',
      url: '#',
      author: "EduSarthi Team",
      rating: 4.7,
      downloads: 15200,
      duration: "30 min/episode",
      level: 'beginner',
      isFree: true,
      thumbnailUrl: "/podcast-cover.jpg",
      publishedDate: "2024-01-12",
      tags: ["Career", "Guidance", "Stories"]
    },
    {
      id: 5,
      title: "English Literature Study Guide",
      description: "Comprehensive study material for English literature covering major works and authors.",
      type: 'ebook',
      category: 'arts',
      url: '#',
      author: "Dr. Anita Verma",
      rating: 4.5,
      downloads: 4200,
      level: 'intermediate',
      isFree: true,
      thumbnailUrl: "/literature-book.jpg",
      publishedDate: "2024-01-05",
      tags: ["English", "Literature", "Arts"]
    },
    {
      id: 6,
      title: "Merit Scholarship Opportunities 2024",
      description: "Complete guide to available scholarships, eligibility criteria, and application processes.",
      type: 'article',
      category: 'general',
      url: '#',
      author: "Scholarship Team",
      rating: 4.9,
      downloads: 18500,
      level: 'beginner',
      isFree: true,
      thumbnailUrl: "/scholarship-guide.jpg",
      publishedDate: "2024-01-20",
      tags: ["Scholarship", "Financial Aid", "Education"]
    },
    {
      id: 7,
      title: "Mathematics Mastery Course",
      description: "Interactive online course covering advanced mathematics topics for competitive exams.",
      type: 'course',
      category: 'science',
      url: '#',
      author: "Prof. Suresh Gupta",
      rating: 4.8,
      downloads: 9800,
      duration: "60 hours",
      level: 'advanced',
      isFree: false,
      thumbnailUrl: "/math-course.jpg",
      publishedDate: "2024-01-18",
      tags: ["Mathematics", "JEE", "Competitive"]
    },
    {
      id: 8,
      title: "Arts & Design Career Paths",
      description: "Explore various career opportunities in arts, design, and creative industries.",
      type: 'video',
      category: 'arts',
      url: '#',
      author: "Creative Minds Studio",
      rating: 4.4,
      downloads: 3400,
      duration: "25 min",
      level: 'beginner',
      isFree: true,
      thumbnailUrl: "/arts-career.jpg",
      publishedDate: "2024-01-14",
      tags: ["Arts", "Design", "Creative"]
    }
  ];

  const getResourceIcon = (type: string) => {
    switch (type) {
      case 'ebook':
        return <BookOpen className="h-5 w-5 text-blue-600" />;
      case 'video':
        return <Video className="h-5 w-5 text-red-600" />;
      case 'podcast':
        return <Headphones className="h-5 w-5 text-purple-600" />;
      case 'article':
        return <FileText className="h-5 w-5 text-green-600" />;
      case 'course':
        return <Award className="h-5 w-5 text-orange-600" />;
      case 'scholarship':
        return <Target className="h-5 w-5 text-pink-600" />;
      default:
        return <Globe className="h-5 w-5 text-gray-600" />;
    }
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'beginner':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'intermediate':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'advanced':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const filteredResources = mockResources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesCategory = selectedCategory === 'all' || resource.category === selectedCategory;
    const matchesType = selectedType === 'all' || resource.type === selectedType;
    
    return matchesSearch && matchesCategory && matchesType;
  });

  const toggleFavorite = (resourceId: number) => {
    setFavorites(prev => 
      prev.includes(resourceId) 
        ? prev.filter(id => id !== resourceId)
        : [...prev, resourceId]
    );
  };

  const resourceCategories = [
    { id: 'all', label: 'All Resources', count: mockResources.length },
    { id: 'science', label: 'Science', count: mockResources.filter(r => r.category === 'science').length },
    { id: 'commerce', label: 'Commerce', count: mockResources.filter(r => r.category === 'commerce').length },
    { id: 'arts', label: 'Arts', count: mockResources.filter(r => r.category === 'arts').length },
    { id: 'general', label: 'General', count: mockResources.filter(r => r.category === 'general').length },
    { id: 'exam-prep', label: 'Exam Prep', count: mockResources.filter(r => r.category === 'exam-prep').length }
  ];

  const resourceTypes = [
    { id: 'all', label: 'All Types', icon: <Globe className="h-4 w-4" /> },
    { id: 'ebook', label: 'E-Books', icon: <BookOpen className="h-4 w-4" /> },
    { id: 'video', label: 'Videos', icon: <Video className="h-4 w-4" /> },
    { id: 'podcast', label: 'Podcasts', icon: <Headphones className="h-4 w-4" /> },
    { id: 'article', label: 'Articles', icon: <FileText className="h-4 w-4" /> },
    { id: 'course', label: 'Courses', icon: <Award className="h-4 w-4" /> }
  ];

  const featuredResources = mockResources.filter(r => r.rating >= 4.8).slice(0, 3);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-blue-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <BookOpen className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-lg bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Learning Resources
                </h1>
                <p className="text-sm text-gray-600">Free study materials, courses, and career guidance</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button onClick={() => onNavigate('colleges')} variant="outline">
                Find Colleges
              </Button>
              <Button onClick={() => onNavigate('landing')}>
                Back to Home
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Featured Resources Banner */}
        <Card className="mb-8 border-0 shadow-lg bg-gradient-to-r from-green-600 to-emerald-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl mb-2">🎓 Featured Resources</h3>
                <p className="text-sm opacity-90 mb-4">
                  Hand-picked high-quality materials to boost your learning
                </p>
                <div className="flex space-x-4">
                  {featuredResources.map((resource, index) => (
                    <Badge key={index} className="bg-white/20 text-white border-white/30">
                      {resource.title.substring(0, 20)}...
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl mb-1">{mockResources.filter(r => r.isFree).length}</div>
                <div className="text-sm opacity-90">Free Resources</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <Card className="border-0 shadow-lg bg-white/95 backdrop-blur-sm sticky top-24">
              <CardHeader>
                <CardTitle className="text-lg">Filters & Categories</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Search */}
                <div className="space-y-2">
                  <label className="text-sm">Search Resources</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search by title, topic..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

                {/* Categories */}
                <div className="space-y-2">
                  <label className="text-sm">Categories</label>
                  <div className="space-y-2">
                    {resourceCategories.map(category => (
                      <Button
                        key={category.id}
                        variant={selectedCategory === category.id ? "default" : "ghost"}
                        className="w-full justify-between"
                        onClick={() => setSelectedCategory(category.id)}
                      >
                        <span>{category.label}</span>
                        <Badge variant="outline">{category.count}</Badge>
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Resource Types */}
                <div className="space-y-2">
                  <label className="text-sm">Resource Type</label>
                  <div className="space-y-2">
                    {resourceTypes.map(type => (
                      <Button
                        key={type.id}
                        variant={selectedType === type.id ? "default" : "ghost"}
                        className="w-full justify-start"
                        onClick={() => setSelectedType(type.id)}
                      >
                        {type.icon}
                        <span className="ml-2">{type.label}</span>
                      </Button>
                    ))}
                  </div>
                </div>

                <Button 
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedCategory('all');
                    setSelectedType('all');
                  }}
                  variant="outline" 
                  className="w-full"
                >
                  Clear Filters
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Resources Grid */}
          <div className="lg:col-span-3">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl">
                {filteredResources.length} Resource{filteredResources.length !== 1 ? 's' : ''} Found
              </h2>
              <div className="text-sm text-gray-600">
                {mockResources.filter(r => r.isFree).length} free resources available
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredResources.map((resource) => (
                <Card key={resource.id} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white/95 backdrop-blur-sm group">
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          {getResourceIcon(resource.type)}
                          <Badge className={`text-xs ${getLevelColor(resource.level)}`}>
                            {resource.level}
                          </Badge>
                          {resource.isFree && (
                            <Badge className="bg-green-100 text-green-800 text-xs">Free</Badge>
                          )}
                        </div>
                        <CardTitle className="text-lg leading-tight group-hover:text-blue-600 transition-colors">
                          {resource.title}
                        </CardTitle>
                        <CardDescription className="mt-1">
                          By {resource.author}
                        </CardDescription>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleFavorite(resource.id)}
                        className="p-2"
                      >
                        <Heart className={`h-4 w-4 ${favorites.includes(resource.id) ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} />
                      </Button>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <p className="text-sm text-gray-600 line-clamp-2">
                      {resource.description}
                    </p>

                    {/* Stats */}
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 text-yellow-500 fill-current" />
                        <span className="font-medium">{resource.rating}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Download className="h-4 w-4 text-gray-500" />
                        <span>{resource.downloads.toLocaleString()}</span>
                      </div>
                      {resource.duration && (
                        <div className="flex items-center space-x-1">
                          <Calendar className="h-4 w-4 text-gray-500" />
                          <span>{resource.duration}</span>
                        </div>
                      )}
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1">
                      {resource.tags.slice(0, 3).map((tag, index) => (
                        <span key={index} className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded">
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex space-x-2 pt-2">
                      <Button size="sm" className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                        {resource.type === 'ebook' ? 'Download' : 
                         resource.type === 'video' ? 'Watch' :
                         resource.type === 'course' ? 'Enroll' : 'Access'}
                        <ExternalLink className="h-3 w-3 ml-1" />
                      </Button>
                      <Button size="sm" variant="outline" className="flex items-center space-x-1">
                        <Eye className="h-3 w-3" />
                        <span>Preview</span>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredResources.length === 0 && (
              <div className="text-center py-12">
                <BookOpen className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg mb-2 text-gray-900">No resources found</h3>
                <p className="text-gray-600 mb-4">
                  Try adjusting your search terms or filters to find more resources.
                </p>
                <Button 
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedCategory('all');
                    setSelectedType('all');
                  }}
                  variant="outline"
                >
                  Clear All Filters
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Additional Info Section */}
        <Card className="border-0 shadow-lg bg-white/95 backdrop-blur-sm mt-12">
          <CardHeader>
            <CardTitle>Resource Guidelines</CardTitle>
            <CardDescription>Important information about accessing and using these resources</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-4 bg-blue-50 rounded-lg">
                <div className="flex items-center space-x-2 mb-3">
                  <BookOpen className="h-5 w-5 text-blue-600" />
                  <h4 className="font-medium">Free Access</h4>
                </div>
                <p className="text-sm text-gray-600">
                  Most resources are completely free and open for all students. No registration required for basic materials.
                </p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <div className="flex items-center space-x-2 mb-3">
                  <Award className="h-5 w-5 text-green-600" />
                  <h4 className="font-medium">Quality Assured</h4>
                </div>
                <p className="text-sm text-gray-600">
                  All resources are reviewed by education experts and align with current curricula and exam patterns.
                </p>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg">
                <div className="flex items-center space-x-2 mb-3">
                  <TrendingUp className="h-5 w-5 text-purple-600" />
                  <h4 className="font-medium">Regular Updates</h4>
                </div>
                <p className="text-sm text-gray-600">
                  Content is regularly updated to reflect the latest changes in syllabi and examination patterns.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}