import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Checkbox } from './ui/checkbox';
import { Progress } from './ui/progress';
import { GraduationCap, User, MapPin, Heart, ArrowLeft, ArrowRight } from 'lucide-react';
import { Page, UserProfile } from '../App';

interface ProfileSetupProps {
  user: UserProfile | null;
  onComplete: (profile: UserProfile) => void;
  onNavigate: (page: Page) => void;
}

export function ProfileSetup({ user, onComplete, onNavigate }: ProfileSetupProps) {
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState<UserProfile>({
    name: user?.name || '',
    age: user?.age || 16,
    gender: '',
    class: '',
    interests: [],
    location: ''
  });

  const totalSteps = 4;
  const progress = (step / totalSteps) * 100;

  const interests = [
    'Mathematics', 'Science', 'History', 'Literature', 'Art & Design',
    'Music', 'Sports', 'Technology', 'Business', 'Social Service',
    'Environment', 'Medicine', 'Engineering', 'Teaching', 'Research'
  ];

  const handleInterestToggle = (interest: string) => {
    setProfile(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      onComplete(profile);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      onNavigate('auth');
    }
  };

  const isStepValid = () => {
    switch (step) {
      case 1: return profile.name.trim() !== '';
      case 2: return profile.age > 0 && profile.gender !== '';
      case 3: return profile.class !== '';
      case 4: return profile.interests.length >= 3 && profile.location.trim() !== '';
      default: return false;
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <User className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-lg mb-2">Basic Information</h3>
              <p className="text-gray-600 text-sm">Let's start with your basic details</p>
            </div>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  placeholder="Enter your full name"
                  className="transition-all duration-300 focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <User className="h-12 w-12 text-purple-600 mx-auto mb-4" />
              <h3 className="text-lg mb-2">Personal Details</h3>
              <p className="text-gray-600 text-sm">Tell us a bit more about yourself</p>
            </div>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="age">Age</Label>
                <Input
                  id="age"
                  type="number"
                  min="13"
                  max="25"
                  value={profile.age}
                  onChange={(e) => setProfile({ ...profile, age: parseInt(e.target.value) || 0 })}
                  placeholder="Enter your age"
                />
              </div>
              
              <div className="space-y-2">
                <Label>Gender</Label>
                <Select onValueChange={(value) => setProfile({ ...profile, gender: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                    <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <GraduationCap className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-lg mb-2">Academic Information</h3>
              <p className="text-gray-600 text-sm">What's your current academic status?</p>
            </div>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Current Class/Grade</Label>
                <Select onValueChange={(value) => setProfile({ ...profile, class: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your current class" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="class-9">Class 9</SelectItem>
                    <SelectItem value="class-10">Class 10</SelectItem>
                    <SelectItem value="class-11">Class 11</SelectItem>
                    <SelectItem value="class-12">Class 12</SelectItem>
                    <SelectItem value="graduate">Graduate</SelectItem>
                    <SelectItem value="postgraduate">Post Graduate</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <Heart className="h-12 w-12 text-purple-600 mx-auto mb-4" />
              <h3 className="text-lg mb-2">Interests & Location</h3>
              <p className="text-gray-600 text-sm">Select at least 3 interests and your location</p>
            </div>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Your Interests (Select at least 3)</Label>
                <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto">
                  {interests.map((interest) => (
                    <div key={interest} className="flex items-center space-x-2">
                      <Checkbox
                        id={interest}
                        checked={profile.interests.includes(interest)}
                        onCheckedChange={() => handleInterestToggle(interest)}
                      />
                      <Label htmlFor={interest} className="text-sm cursor-pointer">
                        {interest}
                      </Label>
                    </div>
                  ))}
                </div>
                <p className="text-sm text-gray-500">
                  Selected: {profile.interests.length} interests
                </p>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="location">Location (City/State)</Label>
                <div className="space-y-2">
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      id="location"
                      value={profile.location}
                      onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                      placeholder="e.g., Mumbai, Maharashtra"
                      className="pl-10"
                    />
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="w-full text-blue-600 border-blue-200 hover:bg-blue-50"
                    onClick={() => {
                      // Simulated GPS detection
                      setProfile({ ...profile, location: "New Delhi, Delhi" });
                    }}
                  >
                    📍 Auto-Detect Location (GPS)
                  </Button>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card className="border-0 shadow-xl bg-white/95 backdrop-blur-sm">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <GraduationCap className="h-7 w-7 text-white" />
              </div>
            </div>
            <CardTitle className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Profile Setup {user?.name && `- Hello ${user.name}!`}
            </CardTitle>
            <CardDescription>
              Step {step} of {totalSteps}
            </CardDescription>
            
            <div className="mt-4">
              <Progress value={progress} className="w-full" />
              <p className="text-sm text-gray-600 mt-2">{Math.round(progress)}% Complete</p>
            </div>
          </CardHeader>

          <CardContent className="space-y-6">
            {renderStep()}

            <div className="flex justify-between pt-6">
              <Button 
                onClick={handleBack}
                variant="outline"
                className="flex items-center space-x-2"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back</span>
              </Button>
              
              <Button 
                onClick={handleNext}
                disabled={!isStepValid()}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 flex items-center space-x-2"
              >
                <span>{step === totalSteps ? 'Complete Setup' : 'Next'}</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Progress Steps Indicator */}
        <div className="flex justify-center mt-6 space-x-2">
          {[1, 2, 3, 4].map((stepNumber) => (
            <div
              key={stepNumber}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                stepNumber <= step
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600'
                  : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}