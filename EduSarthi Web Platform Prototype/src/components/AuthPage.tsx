import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { toast } from 'sonner@2.0.3';
import { GraduationCap, Mail, Lock, User, ArrowLeft, Globe, KeyRound } from 'lucide-react';
import { Page, UserProfile } from '../App';

interface AuthPageProps {
  onLogin: (user: UserProfile) => void;
  onNavigate: (page: Page) => void;
}

export function AuthPage({ onLogin, onNavigate }: AuthPageProps) {
  const [activeTab, setActiveTab] = useState('login');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [forgotPasswordEmail, setForgotPasswordEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Load saved credentials on component mount
  useEffect(() => {
    const savedCredentials = localStorage.getItem('eduSarthiCredentials');
    if (savedCredentials) {
      try {
        const credentials = JSON.parse(savedCredentials);
        setFormData(prev => ({
          ...prev,
          email: credentials.email || '',
          name: credentials.name || ''
        }));
      } catch (error) {
        console.log('Error loading saved credentials');
      }
    }
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent, isLogin: boolean) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call delay
    setTimeout(() => {
      if (isLogin) {
        // Check if user exists in localStorage for login
        const savedUser = localStorage.getItem('eduSarthiUser');
        const savedCredentials = localStorage.getItem('eduSarthiCredentials');
        
        if (savedUser && savedCredentials) {
          try {
            const user = JSON.parse(savedUser);
            const credentials = JSON.parse(savedCredentials);
            
            // Simple credential check
            if (credentials.email === formData.email) {
              toast.success(`Welcome back, ${user.name}!`);
              onLogin(user);
              setIsLoading(false);
              return;
            }
          } catch (error) {
            console.log('Error loading user data');
          }
        }
      }

      // For signup or new login, save credentials and create new user
      const credentials = {
        email: formData.email,
        name: formData.name,
        password: formData.password // In real app, this would be hashed
      };

      localStorage.setItem('eduSarthiCredentials', JSON.stringify(credentials));
      
      const mockUser: UserProfile = {
        name: formData.name || 'Student User',
        age: 16,
        gender: '',
        class: '',
        interests: [],
        location: ''
      };

      // Save user profile for future logins
      localStorage.setItem('eduSarthiUser', JSON.stringify(mockUser));
      
      toast.success(isLogin ? `Welcome back, ${mockUser.name}!` : `Account created successfully! Welcome, ${mockUser.name}!`);
      setIsLoading(false);
      onLogin(mockUser);
    }, 1500);
  };

  const handleForgotPassword = () => {
    if (!forgotPasswordEmail) {
      toast.error('Please enter your email address');
      return;
    }

    // Simulate password reset
    setTimeout(() => {
      toast.success('Password reset link sent to your email!');
      setForgotPasswordEmail('');
    }, 1000);
  };

  const handleGoogleLogin = () => {
    setIsLoading(true);
    
    // Mock Google login
    setTimeout(() => {
      const mockUser: UserProfile = {
        name: 'Google User',
        age: 16,
        gender: '',
        class: '',
        interests: [],
        location: ''
      };
      
      // Save Google user data
      localStorage.setItem('eduSarthiUser', JSON.stringify(mockUser));
      localStorage.setItem('eduSarthiCredentials', JSON.stringify({
        email: 'user@gmail.com',
        name: 'Google User',
        loginType: 'google'
      }));
      
      toast.success('Successfully signed in with Google!');
      setIsLoading(false);
      onLogin(mockUser);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-blue-800 flex items-center justify-center p-4">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-20"></div>
      
      <div className="relative w-full max-w-md">
        {/* Back Button */}
        <Button 
          onClick={() => onNavigate('landing')}
          variant="ghost" 
          className="mb-6 text-white hover:bg-white/20"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Home
        </Button>

        <Card className="border-0 shadow-2xl bg-white/95 backdrop-blur-sm">
          <CardHeader className="text-center pb-6">
            <div className="flex justify-center mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <GraduationCap className="h-7 w-7 text-white" />
              </div>
            </div>
            <CardTitle className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Welcome to EduSarthi
            </CardTitle>
            <CardDescription className="text-gray-600">
              Your journey to the perfect career starts here
            </CardDescription>
            <Badge className="mt-2 bg-green-100 text-green-800 border-green-200">
              🇮🇳 Government Verified Platform
            </Badge>
          </CardHeader>

          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger value="login">Login</TabsTrigger>
                <TabsTrigger value="signup">Sign Up</TabsTrigger>
              </TabsList>

              <TabsContent value="login">
                <form onSubmit={(e) => handleSubmit(e, true)} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="your.email@example.com"
                        className="pl-10"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        id="password"
                        name="password"
                        type="password"
                        placeholder="Enter your password"
                        className="pl-10"
                        value={formData.password}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all duration-300"
                    disabled={isLoading}
                  >
                    {isLoading ? 'Signing In...' : 'Login to Continue'}
                  </Button>

                  <div className="text-center mt-3">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="link" className="text-sm text-blue-600 hover:text-blue-800 p-0">
                          <KeyRound className="h-3 w-3 mr-1" />
                          Forgot Password?
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-md">
                        <DialogHeader>
                          <DialogTitle className="flex items-center space-x-2">
                            <KeyRound className="h-5 w-5 text-blue-600" />
                            <span>Reset Password</span>
                          </DialogTitle>
                          <DialogDescription>
                            Enter your email address and we'll send you a link to reset your password.
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4 pt-4">
                          <div className="space-y-2">
                            <Label htmlFor="forgot-email">Email Address</Label>
                            <div className="relative">
                              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                              <Input
                                id="forgot-email"
                                type="email"
                                placeholder="your.email@example.com"
                                className="pl-10"
                                value={forgotPasswordEmail}
                                onChange={(e) => setForgotPasswordEmail(e.target.value)}
                              />
                            </div>
                          </div>
                          <Button 
                            onClick={handleForgotPassword} 
                            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                          >
                            Send Reset Link
                          </Button>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </form>
              </TabsContent>

              <TabsContent value="signup">
                <form onSubmit={(e) => handleSubmit(e, false)} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="Enter your full name"
                        className="pl-10"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="signup-email">Email</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        id="signup-email"
                        name="email"
                        type="email"
                        placeholder="your.email@example.com"
                        className="pl-10"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="signup-password">Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        id="signup-password"
                        name="password"
                        type="password"
                        placeholder="Create a password"
                        className="pl-10"
                        value={formData.password}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="confirm-password">Confirm Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        id="confirm-password"
                        name="confirmPassword"
                        type="password"
                        placeholder="Confirm your password"
                        className="pl-10"
                        value={formData.confirmPassword}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all duration-300"
                    disabled={isLoading}
                  >
                    {isLoading ? 'Creating Account...' : 'Create Account'}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>

            <div className="mt-6">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-gray-500">Or continue with</span>
                </div>
              </div>

              <Button 
                onClick={handleGoogleLogin}
                variant="outline" 
                className="w-full mt-4 border-gray-300 hover:bg-gray-50 transition-all duration-300"
                disabled={isLoading}
              >
                <Globe className="h-4 w-4 mr-2" />
                {isLoading ? 'Signing In...' : 'Continue with Google'}
              </Button>
            </div>

            <div className="mt-6 text-center text-sm text-gray-600">
              <p>
                By continuing, you agree to our{' '}
                <button className="text-blue-600 hover:underline">Terms of Service</button>
                {' '}and{' '}
                <button className="text-blue-600 hover:underline">Privacy Policy</button>
              </p>
            </div>

            <div className="mt-4 p-3 bg-blue-50 rounded-lg text-center">
              <p className="text-sm text-blue-800">
                🔒 Your data is secure and protected under Government of India data protection guidelines
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="mt-6 text-center">
          <p className="text-white/80 text-sm">
            Need help? Contact our support team at{' '}
            <span className="text-white underline">support@edusarthi.gov.in</span>
          </p>
        </div>
      </div>
    </div>
  );
}