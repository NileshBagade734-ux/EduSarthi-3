import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { 
  Mic, 
  Volume2, 
  Languages,
  MessageCircle,
  Headphones,
  Users,
  ArrowRight
} from 'lucide-react';
import { Page, UserProfile } from '../App';

interface VoiceMentorProps {
  user: UserProfile | null;
  onNavigate: (page: Page) => void;
}

export function VoiceMentor({ user, onNavigate }: VoiceMentorProps) {
  const [isListening, setIsListening] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('hindi');
  const [conversation, setConversation] = useState([
    {
      speaker: 'mentor',
      text: user?.name 
        ? `नमस्ते ${user.name}! मैं आपका करियर गाइड हूं। आप किस बारे में जानना चाहते हैं?` 
        : 'नमस्ते! मैं आपका करियर गाइड हूं। आप किस बारे में जानना चाहते हैं?'
    }
  ]);

  const languages = [
    { code: 'hindi', name: 'हिंदी', flag: '🇮🇳' },
    { code: 'english', name: 'English', flag: '🇬🇧' },
    { code: 'tamil', name: 'தமிழ்', flag: '🇮🇳' },
    { code: 'marathi', name: 'मराठी', flag: '🇮🇳' }
  ];

  const sampleQuestions = [
    'मुझे इंजीनियरिंग में कौन सा कोर्स करना चाहिए?',
    'डॉक्टर बनने के लिए क्या करना होगा?',
    'कॉमर्स में कौन से विकल्प हैं?',
    'मेरे पास कौन से कॉलेज हैं?'
  ];

  const startListening = () => {
    setIsListening(true);
    setTimeout(() => {
      setIsListening(false);
      const response = 'इंजीनियरिंग में आपके पास कई विकल्प हैं - कंप्यूटर साइंस, मैकेनिकल, इलेक्ट्रिकल। आपकी रुचि के अनुसार चुनें।';
      setConversation(prev => [...prev, 
        { speaker: 'user', text: 'मुझे इंजीनियरिंग के बारे में जानना है।' },
        { speaker: 'mentor', text: response }
      ]);
    }, 2000);
  };

  const askQuestion = (question: string) => {
    const response = 'यह एक अच्छा प्रश्न है। आपकी रुचि के अनुसार विकल्प चुनें और कॉलेज फाइंडर का उपयोग करें।';
    setConversation(prev => [...prev, 
      { speaker: 'user', text: question },
      { speaker: 'mentor', text: response }
    ]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-blue-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center">
                <Headphones className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-lg bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                  Voice Mentor {user?.name && `- ${user.name}`}
                </h1>
                <p className="text-sm text-gray-600">AI-powered career guidance in your language</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button onClick={() => onNavigate('recommendations')} variant="outline">
                Back to Results
              </Button>
              <Button onClick={() => onNavigate('career-map')}>
                Career Map
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Language Selector */}
        <Card className="mb-8 border-0 shadow-lg bg-white/95 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Languages className="h-5 w-5 text-blue-600" />
              <span>Choose Your Language</span>
            </CardTitle>
            <CardDescription>Select your preferred language for voice interaction</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {languages.map((lang) => (
                <Button
                  key={lang.code}
                  variant={selectedLanguage === lang.code ? "default" : "outline"}
                  className={`p-3 h-auto ${
                    selectedLanguage === lang.code 
                      ? "bg-gradient-to-r from-green-600 to-emerald-600" 
                      : "hover:bg-green-50"
                  }`}
                  onClick={() => setSelectedLanguage(lang.code)}
                >
                  <div className="text-center">
                    <div className="text-lg mb-1">{lang.flag}</div>
                    <div className="text-sm">{lang.name}</div>
                  </div>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Voice Chat Interface */}
          <div className="lg:col-span-2">
            <Card className="border-0 shadow-xl bg-white/95 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Voice Conversation</span>
                  {isListening && (
                    <Badge className="bg-blue-100 text-blue-800 border-blue-200 animate-pulse">
                      🎤 Listening
                    </Badge>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {/* Conversation History */}
                <div className="h-96 overflow-y-auto mb-6 p-4 bg-gray-50 rounded-lg space-y-4">
                  {conversation.map((message, index) => (
                    <div
                      key={index}
                      className={`flex ${message.speaker === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${
                        message.speaker === 'user'
                          ? 'bg-blue-600 text-white'
                          : 'bg-white border-2 border-green-200'
                      }`}>
                        <div className="flex items-start space-x-2">
                          {message.speaker === 'mentor' && (
                            <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                              <Headphones className="h-3 w-3 text-white" />
                            </div>
                          )}
                          <div className="flex-1">
                            <p className="text-sm">{message.text}</p>
                            {message.speaker === 'mentor' && (
                              <div className="flex items-center space-x-1 mt-2">
                                <Volume2 className="h-3 w-3 text-gray-500" />
                                <span className="text-xs text-gray-500">Audio available</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Voice Controls */}
                <div className="flex items-center justify-center space-x-4">
                  <Button
                    size="lg"
                    className={`rounded-full w-16 h-16 ${
                      isListening 
                        ? 'bg-red-600 hover:bg-red-700 animate-pulse' 
                        : 'bg-green-600 hover:bg-green-700'
                    }`}
                    onClick={startListening}
                    disabled={isListening}
                  >
                    <Mic className="h-6 w-6" />
                  </Button>
                  
                  <div className="text-center">
                    <p className="text-sm text-gray-600">
                      {isListening ? 'Listening... Please wait!' : 'Tap to start speaking'}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions & Sample Questions */}
          <div className="space-y-6">
            {/* Sample Questions */}
            <Card className="border-0 shadow-xl bg-white/95 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-lg">Quick Questions</CardTitle>
                <CardDescription>Tap any question to ask the mentor</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {sampleQuestions.map((question, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      className="w-full text-left p-3 h-auto hover:bg-green-50 hover:border-green-300"
                      onClick={() => askQuestion(question)}
                    >
                      <div className="flex items-center space-x-2">
                        <MessageCircle className="h-4 w-4 text-green-600 flex-shrink-0" />
                        <span className="text-sm">{question}</span>
                      </div>
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Features */}
            <Card className="border-0 shadow-xl bg-gradient-to-br from-green-600 to-emerald-600 text-white">
              <CardHeader>
                <CardTitle>Voice Mentor Features</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Languages className="h-4 w-4" />
                    <span className="text-sm">8 Indian Languages</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Mic className="h-4 w-4" />
                    <span className="text-sm">Speech-to-Text</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Volume2 className="h-4 w-4" />
                    <span className="text-sm">Text-to-Speech</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users className="h-4 w-4" />
                    <span className="text-sm">Rural-Friendly</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Navigation */}
            <Card className="border-0 shadow-xl bg-white/95 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Explore More</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button 
                  onClick={() => onNavigate('colleges')}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600"
                >
                  Find Colleges
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
                <Button 
                  onClick={() => onNavigate('career-map')}
                  variant="outline"
                  className="w-full"
                >
                  Interactive Career Map
                </Button>
                <Button 
                  onClick={() => onNavigate('resources')}
                  variant="outline"
                  className="w-full"
                >
                  Study Resources
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}