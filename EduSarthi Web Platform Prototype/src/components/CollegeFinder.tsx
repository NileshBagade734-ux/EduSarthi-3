import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Slider } from './ui/slider';
import { 
  Search, 
  MapPin, 
  Star, 
  GraduationCap, 
  Users, 
  IndianRupee,
  Filter,
  ExternalLink,
  Heart,
  Award,
  Clock
} from 'lucide-react';
import { Page, UserProfile, QuizResult } from '../App';

interface CollegeFinderProps {
  user: UserProfile | null;
  result: QuizResult | null;
  onNavigate: (page: Page) => void;
}

interface College {
  id: number;
  name: string;
  location: string;
  state: string;
  type: 'Government' | 'Private' | 'Deemed';
  rating: number;
  courses: string[];
  fees: string;
  cutoff: string;
  distance: number;
  image: string;
  established: number;
  students: number;
  placement: number;
  nirf: number;
  features: string[];
}

export function CollegeFinder({ user, result, onNavigate }: CollegeFinderProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedState, setSelectedState] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [maxDistance, setMaxDistance] = useState([100]);
  const [sortBy, setSortBy] = useState('rating');
  const [favorites, setFavorites] = useState<number[]>([]);

  const mockColleges: College[] = [
    {
      id: 1,
      name: "Indian Institute of Technology Delhi",
      location: "New Delhi",
      state: "Delhi",
      type: "Government",
      rating: 4.8,
      courses: ["B.Tech Computer Science", "B.Tech Mechanical", "B.Tech Electrical", "B.Tech Civil"],
      fees: "₹2.5 Lakhs/year",
      cutoff: "JEE Adv Rank 1-500",
      distance: 15,
      image: "/college1.jpg",
      established: 1961,
      students: 8000,
      placement: 95,
      nirf: 2,
      features: ["Top Placements", "Research Excellence", "World Class Faculty"]
    },
    {
      id: 2,
      name: "All India Institute of Medical Sciences",
      location: "New Delhi",
      state: "Delhi",
      type: "Government",
      rating: 4.9,
      courses: ["MBBS", "B.Sc Nursing", "B.Pharma", "B.Sc Biotechnology"],
      fees: "₹5,856/year",
      cutoff: "NEET Score 650+",
      distance: 20,
      image: "/college2.jpg",
      established: 1956,
      students: 2500,
      placement: 100,
      nirf: 1,
      features: ["Best Medical Education", "Super Specialty", "Research Hospital"]
    },
    {
      id: 3,
      name: "Delhi University (North Campus)",
      location: "Delhi",
      state: "Delhi",
      type: "Government",
      rating: 4.5,
      courses: ["B.A Economics", "B.Sc Physics", "B.Com (H)", "B.Sc Mathematics", "B.Sc Chemistry"],
      fees: "₹15,000/year",
      cutoff: "12th - 95%+",
      distance: 25,
      image: "/college3.jpg",
      established: 1922,
      students: 15000,
      placement: 85,
      nirf: 12,
      features: ["Historic Campus", "Diverse Courses", "Cultural Hub"]
    },
    {
      id: 4,
      name: "Netaji Subhas University of Technology",
      location: "Delhi",
      state: "Delhi",
      type: "Government",
      rating: 4.3,
      courses: ["B.Tech IT", "B.Tech ECE", "BBA", "BCA", "B.Tech CSE"],
      fees: "₹1.2 Lakhs/year",
      cutoff: "JEE Main 95 percentile",
      distance: 30,
      image: "/college4.jpg",
      established: 1996,
      students: 6000,
      placement: 88,
      nirf: 35,
      features: ["Industry Connect", "Modern Labs", "Startup Incubation"]
    },
    {
      id: 5,
      name: "Jamia Millia Islamia",
      location: "New Delhi",
      state: "Delhi",
      type: "Government",
      rating: 4.2,
      courses: ["B.A Mass Comm", "B.Arch", "B.Tech", "BBA", "BCA"],
      fees: "₹25,000/year",
      cutoff: "Entrance Test",
      distance: 35,
      image: "/college5.jpg",
      established: 1920,
      students: 18000,
      placement: 78,
      nirf: 42,
      features: ["Central University", "Diverse Programs", "Cultural Heritage"]
    },
    {
      id: 6,
      name: "Shri Ram College of Commerce",
      location: "Delhi",
      state: "Delhi",
      type: "Government",
      rating: 4.6,
      courses: ["B.Com (H)", "B.A Economics (H)", "BBA", "B.Com"],
      fees: "₹18,000/year",
      cutoff: "12th - 98%+",
      distance: 22,
      image: "/college6.jpg",
      established: 1926,
      students: 1200,
      placement: 95,
      nirf: 8,
      features: ["Commerce Excellence", "Alumni Network", "Industry Exposure"]
    },
    {
      id: 7,
      name: "Banaras Hindu University",
      location: "Varanasi",
      state: "Uttar Pradesh",
      type: "Government",
      rating: 4.4,
      courses: ["B.Sc Physics", "B.Sc Chemistry", "B.Sc Mathematics", "B.Tech", "BCA"],
      fees: "₹12,000/year",
      cutoff: "Entrance Test",
      distance: 780,
      image: "/college7.jpg",
      established: 1916,
      students: 30000,
      placement: 82,
      nirf: 15,
      features: ["Ancient University", "Research Focus", "Cultural Heritage"]
    },
    {
      id: 8,
      name: "Jawaharlal Nehru University",
      location: "New Delhi",
      state: "Delhi",
      type: "Government",
      rating: 4.7,
      courses: ["B.A Economics", "B.Sc Life Sciences", "B.A History", "B.Tech"],
      fees: "₹8,000/year",
      cutoff: "Entrance Test",
      distance: 40,
      image: "/college8.jpg",
      established: 1969,
      students: 8500,
      placement: 88,
      nirf: 7,
      features: ["Research Excellence", "Liberal Arts", "Diverse Community"]
    },
    {
      id: 9,
      name: "Indian Statistical Institute",
      location: "Kolkata",
      state: "West Bengal",
      type: "Government",
      rating: 4.6,
      courses: ["B.Sc Statistics", "B.Sc Mathematics", "B.Tech Computer Science", "BCA"],
      fees: "₹6,000/year",
      cutoff: "ISI Entrance",
      distance: 1350,
      image: "/college9.jpg",
      established: 1931,
      students: 2500,
      placement: 98,
      nirf: 5,
      features: ["Statistics Excellence", "Research Institute", "Data Science Hub"]
    },
    {
      id: 10,
      name: "Aligarh Muslim University",
      location: "Aligarh",
      state: "Uttar Pradesh",
      type: "Government",
      rating: 4.3,
      courses: ["B.Tech", "BBA", "BCA", "B.Sc Physics", "B.Com"],
      fees: "₹15,000/year",
      cutoff: "AMU Entrance",
      distance: 140,
      image: "/college10.jpg",
      established: 1875,
      students: 28000,
      placement: 80,
      nirf: 25,
      features: ["Historic University", "Technical Excellence", "Diverse Programs"]
    },
    {
      id: 11,
      name: "National Institute of Technology Delhi",
      location: "New Delhi",
      state: "Delhi",
      type: "Government",
      rating: 4.5,
      courses: ["B.Tech Computer Science", "B.Tech ECE", "B.Tech Mechanical", "B.Tech Civil"],
      fees: "₹1.8 Lakhs/year",
      cutoff: "JEE Main 98 percentile",
      distance: 18,
      image: "/college11.jpg",
      established: 2010,
      students: 4000,
      placement: 92,
      nirf: 18,
      features: ["NIT Excellence", "Industry Connect", "Research Labs"]
    },
    {
      id: 12,
      name: "Indira Gandhi National Open University",
      location: "New Delhi",
      state: "Delhi",
      type: "Government",
      rating: 4.0,
      courses: ["BCA", "BBA", "B.Com", "B.Sc", "B.A"],
      fees: "₹8,000/year",
      cutoff: "Open Admission",
      distance: 28,
      image: "/college12.jpg",
      established: 1985,
      students: 40000,
      placement: 65,
      nirf: 38,
      features: ["Distance Learning", "Flexible Programs", "Affordable Education"]
    },
    {
      id: 13,
      name: "Guru Gobind Singh Indraprastha University",
      location: "New Delhi",
      state: "Delhi",
      type: "Government",
      rating: 4.2,
      courses: ["B.Tech", "BBA", "BCA", "B.Sc IT", "B.Com"],
      fees: "₹45,000/year",
      cutoff: "IPU CET",
      distance: 35,
      image: "/college13.jpg",
      established: 1998,
      students: 15000,
      placement: 85,
      nirf: 28,
      features: ["State University", "Professional Programs", "Industry Partnerships"]
    },
    {
      id: 14,
      name: "Maharaja Agrasen College",
      location: "Delhi",
      state: "Delhi",
      type: "Government",
      rating: 4.4,
      courses: ["B.Com (H)", "BBA", "BCA", "B.A Economics", "B.Sc Mathematics"],
      fees: "₹12,000/year",
      cutoff: "12th - 93%+",
      distance: 32,
      image: "/college14.jpg",
      established: 1994,
      students: 3500,
      placement: 88,
      nirf: 22,
      features: ["DU Affiliated", "Commerce Excellence", "Modern Infrastructure"]
    },
    {
      id: 15,
      name: "Dr. A.P.J. Abdul Kalam Technical University",
      location: "Lucknow",
      state: "Uttar Pradesh",
      type: "Government",
      rating: 4.1,
      courses: ["B.Tech", "BCA", "BBA", "B.Sc IT"],
      fees: "₹60,000/year",
      cutoff: "UPSEE",
      distance: 550,
      image: "/college15.jpg",
      established: 2000,
      students: 50000,
      placement: 75,
      nirf: 45,
      features: ["Technical University", "Multiple Campuses", "Industry Focus"]
    },
    // 50 Additional Government Colleges
    {
      id: 16,
      name: "Government College of Engineering, Aurangabad",
      location: "Aurangabad",
      state: "Maharashtra",
      type: "Government",
      rating: 4.2,
      courses: ["B.Tech Computer Science", "B.Tech Mechanical", "B.Tech Civil", "B.Tech Electrical"],
      fees: "₹75,000/year",
      cutoff: "JEE Main 90 percentile",
      distance: 340,
      image: "/college16.jpg",
      established: 1960,
      students: 2000,
      placement: 85,
      nirf: 48,
      features: ["Government Institute", "Research Focus", "Industry Connect"]
    },
    {
      id: 17,
      name: "Government Engineering College, Kozhikode",
      location: "Kozhikode",
      state: "Kerala",
      type: "Government",
      rating: 4.1,
      courses: ["B.Tech", "B.Sc Engineering", "BCA", "B.Tech Civil"],
      fees: "₹45,000/year",
      cutoff: "Kerala CEE",
      distance: 1200,
      image: "/college17.jpg",
      established: 1995,
      students: 1800,
      placement: 82,
      nirf: 52,
      features: ["State Government", "Quality Education", "Affordable Fees"]
    },
    {
      id: 18,
      name: "Government College of Engineering, Amravati",
      location: "Amravati",
      state: "Maharashtra",
      type: "Government",
      rating: 4.0,
      courses: ["B.Tech", "B.Sc Physics", "B.Sc Chemistry", "BCA"],
      fees: "₹65,000/year",
      cutoff: "JEE Main 85 percentile",
      distance: 580,
      image: "/college18.jpg",
      established: 1965,
      students: 2200,
      placement: 78,
      nirf: 55,
      features: ["Established Institute", "Good Faculty", "Research Programs"]
    },
    {
      id: 19,
      name: "Government College of Engineering, Salem",
      location: "Salem",
      state: "Tamil Nadu",
      type: "Government",
      rating: 4.3,
      courses: ["B.Tech", "B.Sc Mathematics", "BCA", "B.Tech ECE"],
      fees: "₹50,000/year",
      cutoff: "TNEA",
      distance: 1400,
      image: "/college19.jpg",
      established: 1970,
      students: 2500,
      placement: 88,
      nirf: 42,
      features: ["Tamil Nadu Govt", "Excellence in Tech", "Good Placements"]
    },
    {
      id: 20,
      name: "Government College of Engineering, Karad",
      location: "Karad",
      state: "Maharashtra",
      type: "Government",
      rating: 4.1,
      courses: ["B.Tech", "BBA", "BCA", "B.Sc IT"],
      fees: "₹70,000/year",
      cutoff: "JEE Main 88 percentile",
      distance: 450,
      image: "/college20.jpg",
      established: 1985,
      students: 1900,
      placement: 80,
      nirf: 58,
      features: ["Modern Campus", "Industry Tie-ups", "Skill Development"]
    },
    {
      id: 21,
      name: "Government Engineering College, Thrissur",
      location: "Thrissur",
      state: "Kerala",
      type: "Government",
      rating: 4.2,
      courses: ["B.Tech", "B.Sc Engineering", "BCA", "B.Tech CSE"],
      fees: "₹48,000/year",
      cutoff: "Kerala CEE",
      distance: 1250,
      image: "/college21.jpg",
      established: 1990,
      students: 2100,
      placement: 85,
      nirf: 46,
      features: ["Kerala Government", "Quality Education", "Cultural Heritage"]
    },
    {
      id: 22,
      name: "Government College of Engineering, Pune",
      location: "Pune",
      state: "Maharashtra",
      type: "Government",
      rating: 4.4,
      courses: ["B.Tech", "B.Sc Physics", "BBA", "BCA"],
      fees: "₹80,000/year",
      cutoff: "JEE Main 92 percentile",
      distance: 150,
      image: "/college22.jpg",
      established: 1854,
      students: 3000,
      placement: 90,
      nirf: 38,
      features: ["Historic Institute", "Top Rankings", "Industry Connect"]
    },
    {
      id: 23,
      name: "Government Engineering College, Wayanad",
      location: "Wayanad",
      state: "Kerala",
      type: "Government",
      rating: 3.9,
      courses: ["B.Tech", "B.Sc", "BCA", "B.Tech Civil"],
      fees: "₹42,000/year",
      cutoff: "Kerala CEE",
      distance: 1280,
      image: "/college23.jpg",
      established: 2000,
      students: 1600,
      placement: 75,
      nirf: 62,
      features: ["Scenic Location", "Emerging Institute", "Green Campus"]
    },
    {
      id: 24,
      name: "Government College of Engineering, Bargur",
      location: "Bargur",
      state: "Tamil Nadu",
      type: "Government",
      rating: 4.0,
      courses: ["B.Tech", "B.Sc Mathematics", "BCA", "B.Tech Mechanical"],
      fees: "₹52,000/year",
      cutoff: "TNEA",
      distance: 1450,
      image: "/college24.jpg",
      established: 1998,
      students: 1700,
      placement: 79,
      nirf: 60,
      features: ["Government College", "Rural Development Focus", "Affordable Education"]
    },
    {
      id: 25,
      name: "Government Engineering College, Idukki",
      location: "Idukki",
      state: "Kerala",
      type: "Government",
      rating: 3.8,
      courses: ["B.Tech", "B.Sc", "BCA", "B.Tech ECE"],
      fees: "₹40,000/year",
      cutoff: "Kerala CEE",
      distance: 1320,
      image: "/college25.jpg",
      established: 2005,
      students: 1500,
      placement: 72,
      nirf: 65,
      features: ["Hill Station Campus", "Nature Friendly", "Growing Institute"]
    },
    {
      id: 26,
      name: "Government College of Engineering, Kannur",
      location: "Kannur",
      state: "Kerala",
      type: "Government",
      rating: 4.1,
      courses: ["B.Tech", "B.Sc Engineering", "BCA", "B.Tech CSE"],
      fees: "₹46,000/year",
      cutoff: "Kerala CEE",
      distance: 1300,
      image: "/college26.jpg",
      established: 1986,
      students: 2000,
      placement: 83,
      nirf: 50,
      features: ["Established Reputation", "Good Faculty", "Coastal Location"]
    },
    {
      id: 27,
      name: "Government Engineering College, Sreekrishnapuram",
      location: "Sreekrishnapuram",
      state: "Kerala",
      type: "Government",
      rating: 3.9,
      courses: ["B.Tech", "B.Sc", "BCA", "B.Tech Civil"],
      fees: "₹43,000/year",
      cutoff: "Kerala CEE",
      distance: 1240,
      image: "/college27.jpg",
      established: 2002,
      students: 1650,
      placement: 76,
      nirf: 63,
      features: ["Rural Engineering College", "Community Focus", "Emerging Programs"]
    },
    {
      id: 28,
      name: "Government Engineering College, Barton Hill",
      location: "Thiruvananthapuram",
      state: "Kerala",
      type: "Government",
      rating: 4.3,
      courses: ["B.Tech", "B.Sc Engineering", "BCA", "B.Tech ECE"],
      fees: "₹49,000/year",
      cutoff: "Kerala CEE",
      distance: 1350,
      image: "/college28.jpg",
      established: 1999,
      students: 2200,
      placement: 87,
      nirf: 44,
      features: ["Capital City Location", "Modern Facilities", "Research Excellence"]
    },
    {
      id: 29,
      name: "Government Engineering College, Palakkad",
      location: "Palakkad",
      state: "Kerala",
      type: "Government",
      rating: 4.2,
      courses: ["B.Tech", "B.Sc", "BCA", "B.Tech Mechanical"],
      fees: "₹47,000/year",
      cutoff: "Kerala CEE",
      distance: 1220,
      image: "/college29.jpg",
      established: 1993,
      students: 2100,
      placement: 84,
      nirf: 47,
      features: ["Well Established", "Industry Partnerships", "Quality Education"]
    },
    {
      id: 30,
      name: "Government Engineering College, Mananthavady",
      location: "Mananthavady",
      state: "Kerala",
      type: "Government",
      rating: 3.8,
      courses: ["B.Tech", "B.Sc", "BCA", "B.Tech Civil"],
      fees: "₹41,000/year",
      cutoff: "Kerala CEE",
      distance: 1290,
      image: "/college30.jpg",
      established: 2007,
      students: 1400,
      placement: 73,
      nirf: 67,
      features: ["Tribal Area College", "Social Impact", "Nature Campus"]
    },
    {
      id: 31,
      name: "Government College of Engineering, Keonjhar",
      location: "Keonjhar",
      state: "Odisha",
      type: "Government",
      rating: 4.0,
      courses: ["B.Tech", "B.Sc Physics", "BCA", "B.Tech Mining"],
      fees: "₹35,000/year",
      cutoff: "JEE Main 80 percentile",
      distance: 1100,
      image: "/college31.jpg",
      established: 1996,
      students: 1800,
      placement: 77,
      nirf: 56,
      features: ["Mining Engineering", "Tribal Development", "Government Support"]
    },
    {
      id: 32,
      name: "Government College of Engineering, Kalahandi",
      location: "Bhawanipatna",
      state: "Odisha",
      type: "Government",
      rating: 3.9,
      courses: ["B.Tech", "B.Sc", "BCA", "B.Tech Civil"],
      fees: "₹33,000/year",
      cutoff: "OJEE",
      distance: 1200,
      image: "/college32.jpg",
      established: 2001,
      students: 1600,
      placement: 74,
      nirf: 64,
      features: ["Rural Development", "Affordable Education", "Government Initiative"]
    },
    {
      id: 33,
      name: "Government College of Engineering, Baripada",
      location: "Baripada",
      state: "Odisha",
      type: "Government",
      rating: 4.1,
      courses: ["B.Tech", "B.Sc Mathematics", "BCA", "B.Tech ECE"],
      fees: "₹36,000/year",
      cutoff: "OJEE",
      distance: 1150,
      image: "/college33.jpg",
      established: 1998,
      students: 1900,
      placement: 81,
      nirf: 51,
      features: ["Tribal Region College", "Quality Engineering", "Government Backed"]
    },
    {
      id: 34,
      name: "Government Autonomous G.M. College, Sambalpur",
      location: "Sambalpur",
      state: "Odisha",
      type: "Government",
      rating: 4.2,
      courses: ["B.Sc Physics", "B.Sc Chemistry", "BBA", "BCA"],
      fees: "₹25,000/year",
      cutoff: "12th Merit",
      distance: 980,
      image: "/college34.jpg",
      established: 1944,
      students: 3500,
      placement: 70,
      nirf: 68,
      features: ["Historic College", "Autonomous Status", "Diverse Programs"]
    },
    {
      id: 35,
      name: "Govt. Science College, Chatrapur",
      location: "Chatrapur",
      state: "Odisha",
      type: "Government",
      rating: 3.7,
      courses: ["B.Sc Physics", "B.Sc Chemistry", "B.Sc Mathematics", "BCA"],
      fees: "₹20,000/year",
      cutoff: "12th Merit",
      distance: 1250,
      image: "/college35.jpg",
      established: 1965,
      students: 2200,
      placement: 68,
      nirf: 72,
      features: ["Science Focus", "Coastal Location", "Research Opportunities"]
    },
    {
      id: 36,
      name: "ABN Seal College",
      location: "Coochbehar",
      state: "West Bengal",
      type: "Government",
      rating: 3.9,
      courses: ["B.Sc", "BBA", "BCA", "B.Com"],
      fees: "₹15,000/year",
      cutoff: "12th Merit",
      distance: 600,
      image: "/college36.jpg",
      established: 1888,
      students: 2800,
      placement: 72,
      nirf: 69,
      features: ["Historic Institution", "Multi-disciplinary", "Border District College"]
    },
    {
      id: 37,
      name: "Government College of Engineering and Textile Technology, Berhampore",
      location: "Berhampore",
      state: "West Bengal",
      type: "Government",
      rating: 4.0,
      courses: ["B.Tech", "B.Tech Textile", "BCA", "B.Sc IT"],
      fees: "₹45,000/year",
      cutoff: "WBJEE",
      distance: 650,
      image: "/college37.jpg",
      established: 1982,
      students: 2000,
      placement: 78,
      nirf: 57,
      features: ["Textile Specialization", "Government College", "Industry Connect"]
    },
    {
      id: 38,
      name: "P. V. K. N. Government College",
      location: "Chittoor",
      state: "Andhra Pradesh",
      type: "Government",
      rating: 3.8,
      courses: ["B.Sc", "BBA", "BCA", "B.Com"],
      fees: "₹18,000/year",
      cutoff: "AP EAMCET",
      distance: 1200,
      image: "/college38.jpg",
      established: 1970,
      students: 2500,
      placement: 71,
      nirf: 71,
      features: ["Government College", "Multi-stream", "Affordable Education"]
    },
    {
      id: 39,
      name: "Sir C.R. Reddy Educational Institutions",
      location: "Eluru",
      state: "Andhra Pradesh",
      type: "Government",
      rating: 4.1,
      courses: ["B.Tech", "BBA", "BCA", "B.Sc"],
      fees: "₹35,000/year",
      cutoff: "AP EAMCET",
      distance: 1300,
      image: "/college39.jpg",
      established: 1985,
      students: 2200,
      placement: 79,
      nirf: 54,
      features: ["Educational Hub", "Quality Programs", "Industry Partnerships"]
    },
    {
      id: 40,
      name: "National Institute of Technology, Uttarakhand",
      location: "Srinagar",
      state: "Uttarakhand",
      type: "Government",
      rating: 4.5,
      courses: ["B.Tech Computer Science", "B.Tech Mechanical", "B.Tech Civil", "B.Tech ECE"],
      fees: "₹1.6 Lakhs/year",
      cutoff: "JEE Main 95 percentile",
      distance: 250,
      image: "/college40.jpg",
      established: 2010,
      students: 2500,
      placement: 92,
      nirf: 35,
      features: ["NIT Status", "Mountain Campus", "Research Excellence"]
    },
    {
      id: 41,
      name: "Government College, Hisar",
      location: "Hisar",
      state: "Haryana",
      type: "Government",
      rating: 3.9,
      courses: ["B.Sc", "BBA", "BCA", "B.Com"],
      fees: "₹22,000/year",
      cutoff: "12th Merit",
      distance: 180,
      image: "/college41.jpg",
      established: 1958,
      students: 3200,
      placement: 73,
      nirf: 66,
      features: ["Government College", "Established Reputation", "Diverse Courses"]
    },
    {
      id: 42,
      name: "Government College for Girls, Hisar",
      location: "Hisar",
      state: "Haryana",
      type: "Government",
      rating: 3.8,
      courses: ["B.Sc", "BBA", "BCA", "B.Com"],
      fees: "₹20,000/year",
      cutoff: "12th Merit",
      distance: 185,
      image: "/college42.jpg",
      established: 1965,
      students: 2800,
      placement: 70,
      nirf: 73,
      features: ["Women's College", "Safe Environment", "Quality Education"]
    },
    {
      id: 43,
      name: "Government College, Narnaul",
      location: "Narnaul",
      state: "Haryana",
      type: "Government",
      rating: 3.7,
      courses: ["B.Sc", "BBA", "BCA", "B.Com"],
      fees: "₹18,000/year",
      cutoff: "12th Merit",
      distance: 120,
      image: "/college43.jpg",
      established: 1972,
      students: 2400,
      placement: 68,
      nirf: 75,
      features: ["Rural Focus", "Government Support", "Affordable Fees"]
    },
    {
      id: 44,
      name: "Government College, Sector-9, Gurugram",
      location: "Gurugram",
      state: "Haryana",
      type: "Government",
      rating: 4.1,
      courses: ["B.Sc", "BBA", "BCA", "B.Com"],
      fees: "₹28,000/year",
      cutoff: "12th Merit",
      distance: 30,
      image: "/college44.jpg",
      established: 1995,
      students: 2600,
      placement: 82,
      nirf: 49,
      features: ["Metro Location", "Industry Proximity", "Modern Infrastructure"]
    },
    {
      id: 45,
      name: "Government College, Safidon",
      location: "Safidon",
      state: "Haryana",
      type: "Government",
      rating: 3.6,
      courses: ["B.Sc", "BBA", "BCA", "B.Com"],
      fees: "₹17,000/year",
      cutoff: "12th Merit",
      distance: 160,
      image: "/college45.jpg",
      established: 1980,
      students: 2100,
      placement: 66,
      nirf: 78,
      features: ["Small Town College", "Personal Attention", "Community Focus"]
    },
    {
      id: 46,
      name: "Government College, Kaithal",
      location: "Kaithal",
      state: "Haryana",
      type: "Government",
      rating: 3.8,
      courses: ["B.Sc", "BBA", "BCA", "B.Com"],
      fees: "₹19,000/year",
      cutoff: "12th Merit",
      distance: 200,
      image: "/college46.jpg",
      established: 1975,
      students: 2300,
      placement: 69,
      nirf: 74,
      features: ["Government College", "Agricultural Region", "Practical Learning"]
    },
    {
      id: 47,
      name: "Government College, Jind",
      location: "Jind",
      state: "Haryana",
      type: "Government",
      rating: 3.7,
      courses: ["B.Sc", "BBA", "BCA", "B.Com"],
      fees: "₹18,500/year",
      cutoff: "12th Merit",
      distance: 190,
      image: "/college47.jpg",
      established: 1968,
      students: 2200,
      placement: 67,
      nirf: 76,
      features: ["District College", "Government Backed", "Regional Focus"]
    },
    {
      id: 48,
      name: "Government College, Narwana",
      location: "Narwana",
      state: "Haryana",
      type: "Government",
      rating: 3.6,
      courses: ["B.Sc", "BBA", "BCA", "B.Com"],
      fees: "₹17,500/year",
      cutoff: "12th Merit",
      distance: 210,
      image: "/college48.jpg",
      established: 1982,
      students: 1900,
      placement: 65,
      nirf: 79,
      features: ["Rural College", "Community Service", "Low Cost Education"]
    },
    {
      id: 49,
      name: "Government College, Tohana",
      location: "Tohana",
      state: "Haryana",
      type: "Government",
      rating: 3.7,
      courses: ["B.Sc", "BBA", "BCA", "B.Com"],
      fees: "₹18,000/year",
      cutoff: "12th Merit",
      distance: 220,
      image: "/college49.jpg",
      established: 1978,
      students: 2000,
      placement: 67,
      nirf: 77,
      features: ["Government Support", "Regional Development", "Quality Education"]
    },
    {
      id: 50,
      name: "Government College, Ratia",
      location: "Ratia",
      state: "Haryana",
      type: "Government",
      rating: 3.5,
      courses: ["B.Sc", "BBA", "BCA", "B.Com"],
      fees: "₹16,500/year",
      cutoff: "12th Merit",
      distance: 230,
      image: "/college50.jpg",
      established: 1985,
      students: 1800,
      placement: 63,
      nirf: 82,
      features: ["Border Area College", "Government Initiative", "Affordable Education"]
    },
    {
      id: 51,
      name: "Government College, Kalayat",
      location: "Kalayat",
      state: "Haryana",
      type: "Government",
      rating: 3.6,
      courses: ["B.Sc", "BBA", "BCA", "B.Com"],
      fees: "₹17,000/year",
      cutoff: "12th Merit",
      distance: 170,
      image: "/college51.jpg",
      established: 1990,
      students: 1700,
      placement: 64,
      nirf: 80,
      features: ["Small District College", "Personal Care", "Government Backed"]
    },
    {
      id: 52,
      name: "Government College, Assandh",
      location: "Assandh",
      state: "Haryana",
      type: "Government",
      rating: 3.5,
      courses: ["B.Sc", "BBA", "BCA", "B.Com"],
      fees: "₹16,000/year",
      cutoff: "12th Merit",
      distance: 195,
      image: "/college52.jpg",
      established: 1992,
      students: 1600,
      placement: 62,
      nirf: 84,
      features: ["Rural Development", "Government Support", "Low Fees"]
    },
    {
      id: 53,
      name: "Government College, Indri",
      location: "Indri",
      state: "Haryana",
      type: "Government",
      rating: 3.6,
      courses: ["B.Sc", "BBA", "BCA", "B.Com"],
      fees: "₹17,200/year",
      cutoff: "12th Merit",
      distance: 205,
      image: "/college53.jpg",
      established: 1988,
      students: 1650,
      placement: 63,
      nirf: 81,
      features: ["Government College", "Regional Focus", "Quality Programs"]
    },
    {
      id: 54,
      name: "Government College, Pehowa",
      location: "Pehowa",
      state: "Haryana",
      type: "Government",
      rating: 3.7,
      courses: ["B.Sc", "BBA", "BCA", "B.Com"],
      fees: "₹18,200/year",
      cutoff: "12th Merit",
      distance: 215,
      image: "/college54.jpg",
      established: 1976,
      students: 1850,
      placement: 66,
      nirf: 78,
      features: ["Historic Town", "Cultural Heritage", "Government Institution"]
    },
    {
      id: 55,
      name: "Government College, Radaur",
      location: "Radaur",
      state: "Haryana",
      type: "Government",
      rating: 3.6,
      courses: ["B.Sc", "BBA", "BCA", "B.Com"],
      fees: "₹17,800/year",
      cutoff: "12th Merit",
      distance: 240,
      image: "/college55.jpg",
      established: 1983,
      students: 1750,
      placement: 64,
      nirf: 83,
      features: ["Government Support", "Regional College", "Affordable Education"]
    },
    {
      id: 56,
      name: "Government College, Shahbad",
      location: "Shahbad",
      state: "Haryana",
      type: "Government",
      rating: 3.5,
      courses: ["B.Sc", "BBA", "BCA", "B.Com"],
      fees: "₹16,800/year",
      cutoff: "12th Merit",
      distance: 225,
      image: "/college56.jpg",
      established: 1987,
      students: 1700,
      placement: 62,
      nirf: 85,
      features: ["District College", "Community Focus", "Government Backed"]
    },
    {
      id: 57,
      name: "Government College, Barara",
      location: "Barara",
      state: "Haryana",
      type: "Government",
      rating: 3.7,
      courses: ["B.Sc", "BBA", "BCA", "B.Com"],
      fees: "₹18,500/year",
      cutoff: "12th Merit",
      distance: 145,
      image: "/college57.jpg",
      established: 1979,
      students: 1900,
      placement: 67,
      nirf: 77,
      features: ["Government College", "Industrial Area", "Good Connectivity"]
    },
    {
      id: 58,
      name: "Government College, Chhachhrauli",
      location: "Chhachhrauli",
      state: "Haryana",
      type: "Government",
      rating: 3.6,
      courses: ["B.Sc", "BBA", "BCA", "B.Com"],
      fees: "₹17,500/year",
      cutoff: "12th Merit",
      distance: 250,
      image: "/college58.jpg",
      established: 1984,
      students: 1650,
      placement: 63,
      nirf: 81,
      features: ["Border District", "Government Initiative", "Quality Education"]
    },
    {
      id: 59,
      name: "Government College, Ladwa",
      location: "Ladwa",
      state: "Haryana",
      type: "Government",
      rating: 3.5,
      courses: ["B.Sc", "BBA", "BCA", "B.Com"],
      fees: "₹16,900/year",
      cutoff: "12th Merit",
      distance: 235,
      image: "/college59.jpg",
      established: 1989,
      students: 1600,
      placement: 62,
      nirf: 86,
      features: ["Small Town College", "Personal Attention", "Government Support"]
    },
    {
      id: 60,
      name: "Government College, Thanesar",
      location: "Thanesar",
      state: "Haryana",
      type: "Government",
      rating: 3.8,
      courses: ["B.Sc", "BBA", "BCA", "B.Com"],
      fees: "₹19,000/year",
      cutoff: "12th Merit",
      distance: 165,
      image: "/college60.jpg",
      established: 1973,
      students: 2100,
      placement: 69,
      nirf: 74,
      features: ["Historic City", "Religious Center", "Cultural Heritage"]
    },
    {
      id: 61,
      name: "Government College, Yamunanagar",
      location: "Yamunanagar",
      state: "Haryana",
      type: "Government",
      rating: 3.9,
      courses: ["B.Sc", "BBA", "BCA", "B.Com"],
      fees: "₹20,000/year",
      cutoff: "12th Merit",
      distance: 175,
      image: "/college61.jpg",
      established: 1971,
      students: 2300,
      placement: 71,
      nirf: 70,
      features: ["Industrial Town", "Government College", "Job Opportunities"]
    },
    {
      id: 62,
      name: "Government College, Ambala",
      location: "Ambala",
      state: "Haryana",
      type: "Government",
      rating: 4.0,
      courses: ["B.Sc", "BBA", "BCA", "B.Com"],
      fees: "₹21,000/year",
      cutoff: "12th Merit",
      distance: 155,
      image: "/college62.jpg",
      established: 1969,
      students: 2500,
      placement: 75,
      nirf: 65,
      features: ["Cantonment City", "Good Infrastructure", "Government Support"]
    },
    {
      id: 63,
      name: "Government College, Panchkula",
      location: "Panchkula",
      state: "Haryana",
      type: "Government",
      rating: 4.1,
      courses: ["B.Sc", "BBA", "BCA", "B.Com"],
      fees: "₹23,000/year",
      cutoff: "12th Merit",
      distance: 25,
      image: "/college63.jpg",
      established: 1990,
      students: 2400,
      placement: 78,
      nirf: 61,
      features: ["Planned City", "Modern Facilities", "Proximity to Chandigarh"]
    },
    {
      id: 64,
      name: "Government College, Kalka",
      location: "Kalka",
      state: "Haryana",
      type: "Government",
      rating: 3.8,
      courses: ["B.Sc", "BBA", "BCA", "B.Com"],
      fees: "₹20,500/year",
      cutoff: "12th Merit",
      distance: 35,
      image: "/college64.jpg",
      established: 1985,
      students: 1950,
      placement: 70,
      nirf: 73,
      features: ["Hill Station Gateway", "Scenic Location", "Government College"]
    },
    {
      id: 65,
      name: "Government College, Pinjore",
      location: "Pinjore",
      state: "Haryana",
      type: "Government",
      rating: 3.9,
      courses: ["B.Sc", "BBA", "BCA", "B.Com"],
      fees: "₹21,500/year",
      cutoff: "12th Merit",
      distance: 28,
      image: "/college65.jpg",
      established: 1988,
      students: 2050,
      placement: 72,
      nirf: 72,
      features: ["Garden Town", "Historic Significance", "Government Institution"]
    }
  ];

  const states = [
    "Delhi", "Uttar Pradesh", "West Bengal", "Maharashtra", "Karnataka", "Tamil Nadu", 
    "Gujarat", "Telangana", "Rajasthan", "Punjab", "Haryana", "Madhya Pradesh", 
    "Kerala", "Odisha", "Andhra Pradesh", "Uttarakhand"
  ];

  const filteredColleges = mockColleges.filter(college => {
    const matchesSearch = college.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         college.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         college.courses.some(course => course.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesState = selectedState === 'all' || college.state === selectedState;
    const matchesType = selectedType === 'all' || college.type === selectedType;
    const matchesDistance = college.distance <= maxDistance[0];
    
    return matchesSearch && matchesState && matchesType && matchesDistance;
  }).sort((a, b) => {
    switch (sortBy) {
      case 'rating':
        return b.rating - a.rating;
      case 'distance':
        return a.distance - b.distance;
      case 'fees':
        return a.fees.localeCompare(b.fees);
      case 'nirf':
        return a.nirf - b.nirf;
      default:
        return 0;
    }
  });

  const toggleFavorite = (collegeId: number) => {
    setFavorites(prev => 
      prev.includes(collegeId) 
        ? prev.filter(id => id !== collegeId)
        : [...prev, collegeId]
    );
  };

  const getRecommendedCourses = () => {
    if (!result) return [];
    return result.courses.slice(0, 3);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-blue-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <GraduationCap className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-lg bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  College Finder {user?.name && `- Welcome ${user.name}!`}
                </h1>
                <p className="text-sm text-gray-600">Find your perfect college near {user?.location || 'your location'}</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button onClick={() => onNavigate('recommendations')} variant="outline">
                Back to Results
              </Button>
              <Button onClick={() => onNavigate('notifications')}>
                View Notifications
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Recommended Courses Banner */}
        {result && (
          <Card className="mb-8 border-0 shadow-lg bg-gradient-to-r from-blue-600 to-purple-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl mb-2">Looking for colleges offering your recommended courses?</h3>
                  <div className="flex flex-wrap gap-2">
                    {getRecommendedCourses().map((course, index) => (
                      <Badge key={index} className="bg-white/20 text-white border-white/30 hover:bg-white/30">
                        {course}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl mb-1">{filteredColleges.length}</div>
                  <div className="text-sm opacity-90">Colleges Found</div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <Card className="border-0 shadow-lg bg-white/95 backdrop-blur-sm sticky top-24">
              <CardHeader>
                <div className="flex items-center space-x-2">
                  <Filter className="h-5 w-5 text-blue-600" />
                  <CardTitle className="text-lg">Filters</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Search */}
                <div className="space-y-2">
                  <Label>Search Colleges</Label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="College name or course..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

                {/* State Filter */}
                <div className="space-y-2">
                  <Label>State/City</Label>
                  <Select value={selectedState} onValueChange={setSelectedState}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select state" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All States</SelectItem>
                      {states.map(state => (
                        <SelectItem key={state} value={state}>{state}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Type Filter */}
                <div className="space-y-2">
                  <Label>College Type</Label>
                  <Select value={selectedType} onValueChange={setSelectedType}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="Government">Government</SelectItem>
                      <SelectItem value="Private">Private</SelectItem>
                      <SelectItem value="Deemed">Deemed University</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Distance Filter */}
                <div className="space-y-2">
                  <Label>Maximum Distance: {maxDistance[0]} km</Label>
                  <Slider
                    value={maxDistance}
                    onValueChange={setMaxDistance}
                    max={200}
                    min={10}
                    step={10}
                    className="w-full"
                  />
                </div>

                {/* Sort By */}
                <div className="space-y-2">
                  <Label>Sort By</Label>
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger>
                      <SelectValue placeholder="Sort by" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="rating">Rating</SelectItem>
                      <SelectItem value="distance">Distance</SelectItem>
                      <SelectItem value="fees">Fees</SelectItem>
                      <SelectItem value="nirf">NIRF Ranking</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button 
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedState('all');
                    setSelectedType('all');
                    setMaxDistance([100]);
                    setSortBy('rating');
                  }}
                  variant="outline" 
                  className="w-full"
                >
                  Clear Filters
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Colleges Grid */}
          <div className="lg:col-span-3">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl">
                {filteredColleges.length} College{filteredColleges.length !== 1 ? 's' : ''} Found
              </h2>
              <div className="text-sm text-gray-600">
                Showing results within {maxDistance[0]} km
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredColleges.map((college) => (
                <Card key={college.id} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white/95 backdrop-blur-sm group hover:scale-105">
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <Badge variant={college.type === 'Government' ? 'default' : 'secondary'} className="text-xs">
                            {college.type}
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            NIRF #{college.nirf}
                          </Badge>
                        </div>
                        <CardTitle className="text-lg leading-tight group-hover:text-blue-600 transition-colors">
                          {college.name}
                        </CardTitle>
                        <CardDescription className="flex items-center space-x-1 mt-1">
                          <MapPin className="h-3 w-3" />
                          <span>{college.location} • {college.distance} km away</span>
                        </CardDescription>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleFavorite(college.id)}
                        className="p-2"
                      >
                        <Heart className={`h-4 w-4 ${favorites.includes(college.id) ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} />
                      </Button>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    {/* Rating and Stats */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 text-yellow-500 fill-current" />
                        <span className="font-medium">{college.rating}</span>
                        <span className="text-sm text-gray-600">({college.students.toLocaleString()} students)</span>
                      </div>
                      <div className="text-sm text-green-600">
                        {college.placement}% Placement
                      </div>
                    </div>

                    {/* Courses */}
                    <div>
                      <div className="text-sm mb-2">Available Courses:</div>
                      <div className="flex flex-wrap gap-1">
                        {college.courses.slice(0, 2).map((course, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {course}
                          </Badge>
                        ))}
                        {college.courses.length > 2 && (
                          <Badge variant="outline" className="text-xs">
                            +{college.courses.length - 2} more
                          </Badge>
                        )}
                      </div>
                    </div>

                    {/* Key Features */}
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="flex items-center space-x-1">
                        <IndianRupee className="h-3 w-3 text-gray-500" />
                        <span>{college.fees}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Award className="h-3 w-3 text-gray-500" />
                        <span>{college.cutoff}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-3 w-3 text-gray-500" />
                        <span>Est. {college.established}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Users className="h-3 w-3 text-gray-500" />
                        <span>{college.students.toLocaleString()} students</span>
                      </div>
                    </div>

                    {/* Features */}
                    <div>
                      <div className="flex flex-wrap gap-1">
                        {college.features.slice(0, 2).map((feature, index) => (
                          <span key={index} className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded">
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex space-x-2 pt-2">
                      <Button size="sm" className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                        Apply Now
                        <ExternalLink className="h-3 w-3 ml-1" />
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1">
                        View Details
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredColleges.length === 0 && (
              <div className="text-center py-12">
                <GraduationCap className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg mb-2 text-gray-900">No colleges found</h3>
                <p className="text-gray-600 mb-4">
                  Try adjusting your filters or search terms to find more colleges.
                </p>
                <Button 
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedState('all');
                    setSelectedType('all');
                    setMaxDistance([100]);
                  }}
                  variant="outline"
                >
                  Clear All Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}