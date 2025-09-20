# EduSarthi - AI-Powered Career & College Guidance Portal

EduSarthi is a fully functional AI-powered career and college guidance platform designed for students (Class 10-12), parents, teachers, and government users. The platform provides personalized career recommendations, college finder, aptitude assessments, and comprehensive educational resources.

## 🚀 Features

### Core Features
- **Landing Page** - Modern hero section with call-to-action
- **User Authentication** - Secure login/signup system
- **Profile Setup** - Comprehensive user profiling
- **Interactive Aptitude Quiz** - 10-15 gamified questions with AI analysis
- **AI Recommendations** - Personalized career paths and course suggestions
- **College Finder** - Location-based search with advanced filters
- **Notifications Center** - Real-time updates and alerts
- **Analytics Dashboard** - Admin insights and user analytics
- **Resources Section** - Educational materials and guides
- **About/Contact Pages** - Platform information and support

### Technical Features
- **PWA Ready** - Progressive Web App capabilities
- **Responsive Design** - Mobile-first approach
- **Modern UI/UX** - Clean design with blue-purple gradient theme
- **Gamification** - Interactive quiz and engagement elements
- **Data Visualization** - Charts and analytics dashboards

## 🛠️ Tech Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS v4
- **Components**: Shadcn/ui component library
- **Icons**: Lucide React
- **Charts**: Recharts
- **Build Tool**: Vite/Next.js compatible

## 📁 Project Structure

```
├── App.tsx                    # Main application component
├── components/
│   ├── LandingPage.tsx       # Homepage with hero section
│   ├── AuthPage.tsx          # Login/Signup functionality
│   ├── ProfileSetup.tsx      # User profile configuration
│   ├── AptitudeQuiz.tsx      # Interactive aptitude assessment
│   ├── RecommendationsPage.tsx # AI-powered career suggestions
│   ├── CollegeFinder.tsx     # College search and filters
│   ├── NotificationsCenter.tsx # User notifications
│   ├── AnalyticsDashboard.tsx # Admin analytics
│   ├── ResourcesPage.tsx     # Educational resources
│   ├── AboutPage.tsx         # About and contact info
│   └── ui/                   # Shadcn UI components
├── styles/
│   └── globals.css           # Global styles and Tailwind config
└── guidelines/
    └── Guidelines.md         # Development guidelines
```

## 🚦 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/edusarthi.git
cd edusarthi
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Start the development server:
```bash
npm run dev
# or
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎯 Usage

### For Students
1. **Sign up** and complete your profile
2. **Take the aptitude quiz** to discover your strengths
3. **View AI recommendations** for career paths and courses
4. **Search colleges** based on your preferences and location
5. **Access resources** for exam preparation and career guidance

### For Admins
1. Access the **Analytics Dashboard** for user insights
2. Monitor **user engagement** and quiz completion rates
3. View **demographic data** and platform usage statistics

## 🎨 Design System

- **Primary Colors**: Blue-purple gradient theme
- **Typography**: Clean, readable fonts with consistent hierarchy
- **Components**: Card-based layouts with rounded corners
- **Icons**: Lucide React icon set for consistency
- **Responsive**: Mobile-first design approach

## 🔧 Development

### Key Components

1. **Quiz System**: Gamified aptitude assessment with scoring
2. **AI Recommendations**: Mock AI system with career matching
3. **College Database**: Searchable college directory with filters
4. **Analytics**: Real-time dashboard with charts and metrics
5. **Responsive Design**: Optimized for all device sizes

### Data Structure

```typescript
interface UserProfile {
  name: string;
  age: number;
  gender: string;
  class: string;
  interests: string[];
  location: string;
}

interface QuizResult {
  stream: string;
  courses: string[];
  careerPath: string[];
  personality: string;
}
```

## 📱 PWA Features

- Offline capability
- App-like experience
- Push notifications support
- Responsive design
- Fast loading times

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

For support and questions, please contact:
- Email: support@edusarthi.com
- Issues: [GitHub Issues](https://github.com/yourusername/edusarthi/issues)

## 🙏 Acknowledgments

- Shadcn/ui for the component library
- Lucide for the icon set
- Recharts for data visualization
- Tailwind CSS for styling system

---

**EduSarthi** - Empowering students with AI-driven career guidance 🎓✨