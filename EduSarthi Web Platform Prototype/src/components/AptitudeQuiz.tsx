import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Brain, Clock, CheckCircle, ArrowLeft, ArrowRight, Lightbulb, Target } from 'lucide-react';
import { Page, UserProfile, QuizResult } from '../App';

interface AptitudeQuizProps {
  user: UserProfile | null;
  onComplete: (result: QuizResult) => void;
  onNavigate: (page: Page) => void;
}

interface Question {
  id: number;
  question: string;
  options: string[];
  category: 'interest' | 'skill' | 'personality';
  icon: React.ReactNode;
}

export function AptitudeQuiz({ user, onComplete, onNavigate }: AptitudeQuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<{ [key: number]: number }>({});
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setTimeElapsed(prev => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const questions: Question[] = [
    {
      id: 1,
      question: "What type of activities do you enjoy most in your free time?",
      options: [
        "Reading books and research articles",
        "Creating art, music, or writing",
        "Playing sports or outdoor activities",
        "Organizing events or leading groups"
      ],
      category: 'interest',
      icon: <Lightbulb className="h-6 w-6 text-yellow-500" />
    },
    {
      id: 2,
      question: "Which subject do you find most engaging?",
      options: [
        "Mathematics and Physics",
        "Biology and Chemistry",
        "History and Literature",
        "Economics and Business Studies"
      ],
      category: 'interest',
      icon: <Brain className="h-6 w-6 text-blue-500" />
    },
    {
      id: 3,
      question: "How do you prefer to solve problems?",
      options: [
        "Through logical analysis and data",
        "By thinking creatively and brainstorming",
        "By discussing with others and collaborating",
        "By taking immediate action and experimenting"
      ],
      category: 'skill',
      icon: <Target className="h-6 w-6 text-green-500" />
    },
    {
      id: 4,
      question: "What motivates you the most?",
      options: [
        "Solving complex technical challenges",
        "Helping people and making a difference",
        "Creating something beautiful or innovative",
        "Leading teams and achieving goals"
      ],
      category: 'personality',
      icon: <CheckCircle className="h-6 w-6 text-purple-500" />
    },
    {
      id: 5,
      question: "In group projects, you typically:",
      options: [
        "Take charge and coordinate the team",
        "Focus on research and technical aspects",
        "Contribute creative ideas and solutions",
        "Ensure everyone is included and motivated"
      ],
      category: 'personality',
      icon: <Target className="h-6 w-6 text-red-500" />
    },
    {
      id: 6,
      question: "Which career environment appeals to you most?",
      options: [
        "High-tech labs and research facilities",
        "Hospitals and healthcare settings",
        "Creative studios and design offices",
        "Corporate boardrooms and business centers"
      ],
      category: 'interest',
      icon: <Lightbulb className="h-6 w-6 text-indigo-500" />
    },
    {
      id: 7,
      question: "Your ideal weekend would involve:",
      options: [
        "Building or coding a personal project",
        "Volunteering for a social cause",
        "Visiting museums or attending cultural events",
        "Networking at professional events"
      ],
      category: 'personality',
      icon: <Brain className="h-6 w-6 text-pink-500" />
    },
    {
      id: 8,
      question: "What type of recognition do you value most?",
      options: [
        "Technical expertise and innovation awards",
        "Community service and humanitarian recognition",
        "Artistic or creative achievements",
        "Leadership and business success"
      ],
      category: 'personality',
      icon: <CheckCircle className="h-6 w-6 text-orange-500" />
    },
    {
      id: 9,
      question: "Which skill would you most like to develop?",
      options: [
        "Advanced programming or technical skills",
        "Medical or scientific research abilities",
        "Artistic or design capabilities",
        "Business strategy and management"
      ],
      category: 'skill',
      icon: <Target className="h-6 w-6 text-cyan-500" />
    },
    {
      id: 10,
      question: "When facing a difficult decision, you:",
      options: [
        "Analyze all data and create logical frameworks",
        "Consider the impact on people and society",
        "Trust your intuition and creative instincts",
        "Weigh risks and potential business outcomes"
      ],
      category: 'skill',
      icon: <Lightbulb className="h-6 w-6 text-teal-500" />
    },
    {
      id: 11,
      question: "What type of news or content interests you most?",
      options: [
        "Technology and scientific breakthroughs",
        "Healthcare and social welfare stories",
        "Arts, culture, and entertainment news",
        "Business and economic developments"
      ],
      category: 'interest',
      icon: <Brain className="h-6 w-6 text-violet-500" />
    },
    {
      id: 12,
      question: "Your communication style is typically:",
      options: [
        "Technical and detail-oriented",
        "Empathetic and supportive",
        "Expressive and creative",
        "Persuasive and goal-focused"
      ],
      category: 'personality',
      icon: <CheckCircle className="h-6 w-6 text-emerald-500" />
    },
    {
      id: 13,
      question: "Which type of challenge excites you most?",
      options: [
        "Designing innovative solutions to complex problems",
        "Finding ways to improve human health and wellbeing",
        "Creating meaningful and impactful artistic works",
        "Building successful organizations and teams"
      ],
      category: 'interest',
      icon: <Target className="h-6 w-6 text-rose-500" />
    },
    {
      id: 14,
      question: "Your ideal learning environment would be:",
      options: [
        "Hands-on labs with cutting-edge equipment",
        "Clinical settings with real-world applications",
        "Creative workshops with artistic freedom",
        "Dynamic classrooms with case studies"
      ],
      category: 'skill',
      icon: <Lightbulb className="h-6 w-6 text-amber-500" />
    },
    {
      id: 15,
      question: "What legacy would you like to leave?",
      options: [
        "Groundbreaking technological innovations",
        "Improved healthcare and quality of life",
        "Beautiful and inspiring creative works",
        "Successful businesses and economic growth"
      ],
      category: 'personality',
      icon: <Brain className="h-6 w-6 text-lime-500" />
    }
  ];

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswer = (optionIndex: number) => {
    setAnswers({ ...answers, [currentQuestion]: optionIndex });
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      handleSubmit();
    }
  };

  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmit = () => {
    // Analyze answers to determine stream and recommendations
    const result = analyzeAnswers(answers);
    setIsCompleted(true);
    
    // Simulate AI processing time
    setTimeout(() => {
      onComplete(result);
    }, 2000);
  };

  const analyzeAnswers = (answers: { [key: number]: number }): QuizResult => {
    // Enhanced scoring algorithm based on answer patterns
    const scores = { 
      sciencePCM: 0, 
      sciencePCB: 0, 
      arts: 0, 
      commerce: 0,
      computerScience: 0,
      management: 0
    };
    
    Object.entries(answers).forEach(([questionIndex, answerIndex]) => {
      const qIndex = parseInt(questionIndex);
      
      // Question-specific scoring based on content
      switch (qIndex) {
        case 1: // Subject preference
          if (answerIndex === 0) scores.sciencePCM += 3; // Math/Physics
          if (answerIndex === 1) scores.sciencePCB += 3; // Bio/Chemistry
          if (answerIndex === 2) scores.arts += 3; // History/Literature
          if (answerIndex === 3) scores.commerce += 3; // Economics/Business
          break;
        case 2: // Problem solving
          if (answerIndex === 0) scores.sciencePCM += 2; // Logical analysis
          if (answerIndex === 1) scores.arts += 2; // Creative thinking
          if (answerIndex === 2) scores.management += 2; // Collaboration
          if (answerIndex === 3) scores.computerScience += 2; // Experimentation
          break;
        case 5: // Career environment
          if (answerIndex === 0) scores.sciencePCM += 3; // High-tech labs
          if (answerIndex === 1) scores.sciencePCB += 3; // Healthcare
          if (answerIndex === 2) scores.arts += 3; // Creative studios
          if (answerIndex === 3) scores.commerce += 3; // Business centers
          break;
        case 8: // Skill development
          if (answerIndex === 0) scores.computerScience += 3; // Programming
          if (answerIndex === 1) scores.sciencePCB += 3; // Medical research
          if (answerIndex === 2) scores.arts += 3; // Artistic skills
          if (answerIndex === 3) scores.management += 3; // Business strategy
          break;
        case 10: // Content interest
          if (answerIndex === 0) scores.sciencePCM += 2; // Technology
          if (answerIndex === 1) scores.sciencePCB += 2; // Healthcare
          if (answerIndex === 2) scores.arts += 2; // Arts/Culture
          if (answerIndex === 3) scores.commerce += 2; // Business/Economics
          break;
        default:
          // General scoring for other questions
          if (answerIndex === 0) scores.sciencePCM += 1;
          if (answerIndex === 1) scores.sciencePCB += 1;
          if (answerIndex === 2) scores.arts += 1;
          if (answerIndex === 3) scores.commerce += 1;
      }
    });

    // Add computer science and management scores to appropriate streams
    scores.sciencePCM += scores.computerScience;
    scores.commerce += scores.management;

    // Determine recommended stream
    const maxScore = Math.max(scores.sciencePCM, scores.sciencePCB, scores.arts, scores.commerce);
    let stream = 'Science (PCM)';
    let courses: string[] = [];
    let careerPath: string[] = [];
    let personality = '';

    if (scores.sciencePCM === maxScore) {
      if (scores.computerScience > 2) {
        stream = 'Science (PCM) - Computer Science Focus';
        courses = ['B.Tech Computer Science', 'BCA', 'B.Sc IT', 'B.Tech Information Technology'];
        careerPath = ['JEE Main/12th PCM → B.Tech/BCA → Software Developer → Senior Developer → Tech Lead'];
        personality = 'Technical Problem Solver';
      } else {
        stream = 'Science (PCM) - Engineering Focus';
        courses = ['B.Tech Mechanical', 'B.Tech Civil', 'B.Tech Electrical', 'B.Sc Physics'];
        careerPath = ['JEE Main → B.Tech → Engineer → Senior Engineer → Project Manager'];
        personality = 'Analytical Engineer';
      }
    } else if (scores.sciencePCB === maxScore) {
      stream = 'Science (PCB) - Medical/Life Sciences';
      courses = ['MBBS', 'B.Sc Nursing', 'B.Pharma', 'B.Sc Biotechnology'];
      careerPath = ['NEET → Medical College → Doctor/Researcher → Specialist → Department Head'];
      personality = 'Compassionate Healer';
    } else if (scores.arts === maxScore) {
      stream = 'Arts/Humanities';
      courses = ['B.A English', 'B.A Psychology', 'B.A History', 'B.A Journalism', 'B.Fine Arts'];
      careerPath = ['12th Arts → Bachelor\'s → Content Creator/Counselor → Senior Position → Leadership Role'];
      personality = 'Creative Thinker';
    } else {
      if (scores.management > 2) {
        stream = 'Commerce - Business Management Focus';
        courses = ['BBA', 'B.Com (H)', 'BCA', 'B.Com with specialization'];
        careerPath = ['12th Commerce → BBA/B.Com → MBA → Manager → Business Leader'];
        personality = 'Strategic Leader';
      } else {
        stream = 'Commerce - Finance Focus';
        courses = ['B.Com (H)', 'B.Com', 'BBA Finance', 'BCA'];
        careerPath = ['12th Commerce → B.Com → CA/CFA → Financial Analyst → Finance Manager'];
        personality = 'Financial Strategist';
      }
    }

    return {
      stream,
      courses,
      careerPath,
      personality
    };
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const currentQ = questions[currentQuestion];

  if (isCompleted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center p-4 relative overflow-hidden">
        {/* Confetti Animation */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-gradient-to-r from-yellow-400 to-orange-500 animate-bounce"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${1 + Math.random()}s`
              }}
            />
          ))}
        </div>
        
        <Card className="w-full max-w-md border-0 shadow-xl bg-white/95 backdrop-blur-sm">
          <CardContent className="p-8 text-center">
            <div className="relative mb-6">
              <div className="animate-spin w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full mx-auto"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Brain className="h-8 w-8 text-blue-600 animate-pulse" />
              </div>
            </div>
            <h3 className="text-xl mb-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              🧠 AI Processing Your Results...
            </h3>
            <p className="text-gray-600 mb-4">Our advanced AI is analyzing your responses to create personalized recommendations just for {user?.name}!</p>
            <div className="flex justify-center space-x-2 mb-4">
              <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-purple-600 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
              <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            </div>
            <p className="text-sm text-blue-600">✨ Calculating stream match percentage...</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-4">
      {/* Header */}
      <div className="max-w-4xl mx-auto mb-6">
        <div className="flex items-center justify-between bg-white/80 backdrop-blur-sm rounded-lg p-4 shadow-lg">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <Brain className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Aptitude Assessment {user?.name && `- ${user.name}`}
              </h1>
              <p className="text-sm text-gray-600">Discover your perfect career path</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <Badge variant="outline" className="flex items-center space-x-1">
              <Clock className="h-3 w-3" />
              <span>{formatTime(timeElapsed)}</span>
            </Badge>
            <Button 
              onClick={() => onNavigate('profile-setup')}
              variant="ghost"
              size="sm"
            >
              <ArrowLeft className="h-4 w-4 mr-1" />
              Back
            </Button>
          </div>
        </div>
      </div>

      {/* Progress */}
      <div className="max-w-4xl mx-auto mb-8">
        <div className="bg-white/80 backdrop-blur-sm rounded-lg p-6 shadow-lg">
          <div className="flex justify-between items-center mb-3">
            <span className="text-sm">Question {currentQuestion + 1} of {questions.length}</span>
            <span className="text-sm text-gray-600">{Math.round(progress)}% Complete</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>
      </div>

      {/* Question Card */}
      <div className="max-w-4xl mx-auto">
        <Card className="border-0 shadow-xl bg-white/95 backdrop-blur-sm">
          <CardHeader className="text-center pb-4">
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full">
                {currentQ.icon}
              </div>
            </div>
            <Badge className="mb-3 bg-gradient-to-r from-blue-100 to-purple-100 text-gray-700 border-0">
              {currentQ.category.charAt(0).toUpperCase() + currentQ.category.slice(1)} Question
            </Badge>
            <CardTitle className="text-xl leading-relaxed">
              {currentQ.question}
            </CardTitle>
            <CardDescription>
              Choose the option that best describes you
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            {currentQ.options.map((option, index) => (
              <Button
                key={index}
                onClick={() => handleAnswer(index)}
                variant={answers[currentQuestion] === index ? "default" : "outline"}
                className={`w-full p-6 text-left justify-start transition-all duration-300 hover:scale-105 ${
                  answers[currentQuestion] === index
                    ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg"
                    : "hover:bg-blue-50 hover:border-blue-300"
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                    answers[currentQuestion] === index
                      ? "border-white bg-white"
                      : "border-gray-300"
                  }`}>
                    {answers[currentQuestion] === index && (
                      <CheckCircle className="h-4 w-4 text-blue-600" />
                    )}
                  </div>
                  <span className="flex-1">{option}</span>
                </div>
              </Button>
            ))}

            <div className="flex justify-between pt-6">
              <Button 
                onClick={handleBack}
                variant="outline"
                disabled={currentQuestion === 0}
                className="flex items-center space-x-2"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Previous</span>
              </Button>
              
              <Button 
                onClick={handleNext}
                disabled={answers[currentQuestion] === undefined}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 flex items-center space-x-2"
              >
                <span>{currentQuestion === questions.length - 1 ? 'Submit Quiz' : 'Next'}</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Question Navigation Dots */}
      <div className="flex justify-center mt-8 space-x-2">
        {questions.map((_, index) => (
          <div
            key={index}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentQuestion
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 scale-125'
                : index < currentQuestion
                ? 'bg-green-500'
                : 'bg-gray-300'
            }`}
          />
        ))}
      </div>
    </div>
  );
}