import React, { useState, useEffect } from 'react';
import { Toaster } from './components/ui/sonner';
import { LandingPage } from './components/LandingPage';
import { AuthPage } from './components/AuthPage';
import { ProfileSetup } from './components/ProfileSetup';
import { AptitudeQuiz } from './components/AptitudeQuiz';
import { RecommendationsPage } from './components/RecommendationsPage';
import { CollegeFinder } from './components/CollegeFinder';
import { NotificationsCenter } from './components/NotificationsCenter';
import { AnalyticsDashboard } from './components/AnalyticsDashboard';
import { ResourcesPage } from './components/ResourcesPage';
import { AboutPage } from './components/AboutPage';
import { InteractiveCareerMap } from './components/InteractiveCareerMap';
import { VoiceMentor } from './components/VoiceMentor';

export type Page = 'landing' | 'auth' | 'profile-setup' | 'quiz' | 'recommendations' | 'colleges' | 'notifications' | 'analytics' | 'resources' | 'about' | 'career-map' | 'voice-mentor';

export interface UserProfile {
  name: string;
  age: number;
  gender: string;
  class: string;
  interests: string[];
  location: string;
}

export interface QuizResult {
  stream: string;
  courses: string[];
  careerPath: string[];
  personality: string;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [user, setUser] = useState<UserProfile | null>(null);
  const [quizResult, setQuizResult] = useState<QuizResult | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);

  // Check for existing user session on app load
  useEffect(() => {
    const savedUser = localStorage.getItem('eduSarthiUser');
    const savedQuizResult = localStorage.getItem('eduSarthiQuizResult');
    
    if (savedUser) {
      try {
        const userData = JSON.parse(savedUser);
        setUser(userData);
        
        // If user has completed profile setup, redirect accordingly
        if (userData.class && userData.interests?.length > 0) {
          if (savedQuizResult) {
            const quizData = JSON.parse(savedQuizResult);
            setQuizResult(quizData);
            setCurrentPage('recommendations');
          } else {
            setCurrentPage('quiz');
          }
        } else {
          setCurrentPage('profile-setup');
        }
      } catch (error) {
        console.log('Error loading saved user data');
        // Clear corrupted data
        localStorage.removeItem('eduSarthiUser');
        localStorage.removeItem('eduSarthiQuizResult');
      }
    }
  }, []);

  const navigateTo = (page: Page) => {
    setCurrentPage(page);
  };

  const handleLogin = (userData: UserProfile) => {
    setUser(userData);
    
    // Check if user has already completed profile setup
    const savedUser = localStorage.getItem('eduSarthiUser');
    if (savedUser) {
      try {
        const existingUser = JSON.parse(savedUser);
        if (existingUser.class && existingUser.interests?.length > 0) {
          // User already has complete profile, check for quiz results
          const savedQuizResult = localStorage.getItem('eduSarthiQuizResult');
          if (savedQuizResult) {
            const quizData = JSON.parse(savedQuizResult);
            setQuizResult(quizData);
            setCurrentPage('recommendations');
            return;
          } else {
            setCurrentPage('quiz');
            return;
          }
        }
      } catch (error) {
        console.log('Error checking existing profile');
      }
    }
    
    setCurrentPage('profile-setup');
  };

  const handleProfileComplete = (profileData: UserProfile) => {
    setUser(profileData);
    // Save updated profile to localStorage
    localStorage.setItem('eduSarthiUser', JSON.stringify(profileData));
    setCurrentPage('quiz');
  };

  const handleQuizComplete = (result: QuizResult) => {
    setQuizResult(result);
    // Save quiz results to localStorage
    localStorage.setItem('eduSarthiQuizResult', JSON.stringify(result));
    setCurrentPage('recommendations');
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'landing':
        return <LandingPage onNavigate={navigateTo} />;
      case 'auth':
        return <AuthPage onLogin={handleLogin} onNavigate={navigateTo} />;
      case 'profile-setup':
        return <ProfileSetup user={user} onComplete={handleProfileComplete} onNavigate={navigateTo} />;
      case 'quiz':
        return <AptitudeQuiz user={user} onComplete={handleQuizComplete} onNavigate={navigateTo} />;
      case 'recommendations':
        return <RecommendationsPage user={user} result={quizResult} onNavigate={navigateTo} />;
      case 'colleges':
        return <CollegeFinder user={user} result={quizResult} onNavigate={navigateTo} />;
      case 'notifications':
        return <NotificationsCenter user={user} onNavigate={navigateTo} />;
      case 'analytics':
        return <AnalyticsDashboard onNavigate={navigateTo} />;
      case 'resources':
        return <ResourcesPage onNavigate={navigateTo} />;
      case 'about':
        return <AboutPage onNavigate={navigateTo} />;
      case 'career-map':
        return <InteractiveCareerMap user={user} result={quizResult} onNavigate={navigateTo} />;
      case 'voice-mentor':
        return <VoiceMentor user={user} onNavigate={navigateTo} />;
      default:
        return <LandingPage onNavigate={navigateTo} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {renderCurrentPage()}
      <Toaster position="top-right" richColors />
    </div>
  );
}