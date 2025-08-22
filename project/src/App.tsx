import React, { useState } from 'react';
import { Calendar, Users, Trophy, Bell, Image, Award, ChevronRight, MapPin, Clock, ExternalLink } from 'lucide-react';

interface Event {
  id: number;
  title: string;
  date: string;
  location: string;
  description: string;
  status: 'upcoming' | 'ongoing' | 'completed';
  image: string;
}

interface Member {
  id: number;
  name: string;
  role: string;
  department: string;
  image: string;
  achievements: string[];
}

interface Announcement {
  id: number;
  title: string;
  content: string;
  date: string;
  priority: 'high' | 'medium' | 'low';
}

interface Result {
  id: number;
  title: string;
  description: string;
  metric: string;
  value: string;
  date: string;
}

function App() {
  const [activeSection, setActiveSection] = useState('home');

  const events: Event[] = [
    {
      id: 1,
      title: "Annual ITFT Technology Summit 2025",
      date: "2025-03-15",
      location: "Convention Center, Tech City",
      description: "A comprehensive gathering of technology leaders and innovators to discuss the future of IT.",
      status: "upcoming",
      image: "https://images.pexels.com/photos/1181605/pexels-photo-1181605.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      id: 2,
      title: "Digital Transformation Workshop",
      date: "2025-02-20",
      location: "ITFT Training Center",
      description: "Hands-on workshop covering latest digital transformation strategies and tools.",
      status: "upcoming",
      image: "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      id: 3,
      title: "ITFT Innovation Awards 2024",
      date: "2024-12-10",
      location: "Grand Ballroom, City Hotel",
      description: "Recognizing outstanding contributions to technological innovation and excellence.",
      status: "completed",
      image: "https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=800"
    }
  ];

  const members: Member[] = [
    {
      id: 1,
      name: "Dr. Sarah Johnson",
      role: "Director",
      department: "Strategic Planning",
      image: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=400",
      achievements: ["Tech Leadership Award 2024", "Innovation Excellence Medal"]
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Senior Manager",
      department: "Research & Development",
      image: "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=400",
      achievements: ["Best Research Paper 2024", "Digital Innovation Award"]
    },
    {
      id: 3,
      name: "Dr. Priya Sharma",
      role: "Technical Lead",
      department: "AI & Machine Learning",
      image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400",
      achievements: ["AI Excellence Award", "Outstanding Contribution Medal"]
    },
    {
      id: 4,
      name: "James Wilson",
      role: "Project Manager",
      department: "Infrastructure",
      image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400",
      achievements: ["Project Excellence Award", "Team Leadership Recognition"]
    }
  ];

  const announcements: Announcement[] = [
    {
      id: 1,
      title: "ITFT Launches New Digital Initiative",
      content: "We are excited to announce the launch of our comprehensive digital transformation program aimed at enhancing technological capabilities across all sectors.",
      date: "2025-01-10",
      priority: "high"
    },
    {
      id: 2,
      title: "Registration Open for Technology Summit",
      content: "Early bird registration is now available for our Annual Technology Summit. Secure your spot for this flagship event featuring industry leaders.",
      date: "2025-01-08",
      priority: "medium"
    },
    {
      id: 3,
      title: "New Partnership with Tech Universities",
      content: "ITFT has established strategic partnerships with leading technology universities to foster innovation and talent development.",
      date: "2025-01-05",
      priority: "low"
    }
  ];

  const results: Result[] = [
    {
      id: 1,
      title: "Technology Adoption Rate",
      description: "Successful implementation of new technologies across member organizations",
      metric: "Adoption Rate",
      value: "92%",
      date: "2024-12-31"
    },
    {
      id: 2,
      title: "Training Programs Completed",
      description: "Professional development programs completed by ITFT members",
      metric: "Programs",
      value: "156",
      date: "2024-12-31"
    },
    {
      id: 3,
      title: "Innovation Projects",
      description: "Successful innovation projects launched through ITFT initiatives",
      metric: "Projects",
      value: "89",
      date: "2024-12-31"
    }
  ];

  const galleryItems = [
    {
      id: 1,
      type: 'image',
      title: 'Annual Conference 2024',
      url: 'https://images.pexels.com/photos/2774556/pexels-photo-2774556.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Events'
    },
    {
      id: 2,
      type: 'image',
      title: 'Innovation Lab Opening',
      url: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Facilities'
    },
    {
      id: 3,
      type: 'image',
      title: 'Team Collaboration Session',
      url: 'https://images.pexels.com/photos/1181396/pexels-photo-1181396.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Activities'
    },
    {
      id: 4,
      type: 'image',
      title: 'Award Ceremony 2024',
      url: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Awards'
    }
  ];

  const navigationItems = [
    { id: 'home', label: 'Home', icon: Users },
    { id: 'events', label: 'Events', icon: Calendar },
    { id: 'results', label: 'Results', icon: Trophy },
    { id: 'members', label: 'Members', icon: Users },
    { id: 'announcements', label: 'News', icon: Bell },
    { id: 'gallery', label: 'Gallery', icon: Image },
    { id: 'achievements', label: 'Achievements', icon: Award }
  ];

  const renderHome = () => (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 text-white py-24">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            ITFT Digital Platform
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90 max-w-3xl mx-auto">
            Empowering innovation through technology leadership, fostering collaboration, and driving digital transformation across industries.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors duration-200 flex items-center justify-center gap-2">
              Explore Our Work <ChevronRight className="w-4 h-4" />
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors duration-200">
              Join ITFT
            </button>
          </div>
        </div>
      </section>

      {/* Key Metrics */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="text-center p-6 bg-gradient-to-b from-blue-50 to-white rounded-xl border border-blue-100">
            <div className="text-4xl font-bold text-blue-600 mb-2">500+</div>
            <div className="text-gray-600">Active Members</div>
          </div>
          <div className="text-center p-6 bg-gradient-to-b from-teal-50 to-white rounded-xl border border-teal-100">
            <div className="text-4xl font-bold text-teal-600 mb-2">150+</div>
            <div className="text-gray-600">Projects Completed</div>
          </div>
          <div className="text-center p-6 bg-gradient-to-b from-orange-50 to-white rounded-xl border border-orange-100">
            <div className="text-4xl font-bold text-orange-600 mb-2">25+</div>
            <div className="text-gray-600">Industry Partners</div>
          </div>
          <div className="text-center p-6 bg-gradient-to-b from-green-50 to-white rounded-xl border border-green-100">
            <div className="text-4xl font-bold text-green-600 mb-2">95%</div>
            <div className="text-gray-600">Success Rate</div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Mission</h3>
            <p className="text-gray-600 leading-relaxed">
              To advance technological innovation and foster digital transformation through collaborative research, 
              strategic partnerships, and comprehensive professional development programs that benefit society and industry.
            </p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Vision</h3>
            <p className="text-gray-600 leading-relaxed">
              To be the leading catalyst for technological advancement and digital innovation, creating a connected 
              ecosystem where ideas flourish and transformative solutions emerge to address global challenges.
            </p>
          </div>
        </div>
      </section>

      {/* Recent Highlights */}
      <section className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Recent Highlights</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {events.slice(0, 3).map((event) => (
            <div key={event.id} className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-shadow duration-300">
              <img src={event.image} alt={event.title} className="w-full h-48 object-cover" />
              <div className="p-6">
                <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium mb-3 ${
                  event.status === 'upcoming' ? 'bg-blue-100 text-blue-600' :
                  event.status === 'ongoing' ? 'bg-green-100 text-green-600' :
                  'bg-gray-100 text-gray-600'
                }`}>
                  {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
                </div>
                <h3 className="text-xl font-semibold mb-2 text-gray-800">{event.title}</h3>
                <p className="text-gray-600 mb-4 line-clamp-2">{event.description}</p>
                <div className="flex items-center text-sm text-gray-500 space-x-4">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {new Date(event.date).toLocaleDateString()}
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {event.location}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );

  const renderEvents = () => (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800">Events & Activities</h2>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">All</button>
          <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors">Upcoming</button>
          <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors">Completed</button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {events.map((event) => (
          <div key={event.id} className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 hover:scale-105">
            <img src={event.image} alt={event.title} className="w-full h-48 object-cover" />
            <div className="p-6">
              <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium mb-3 ${
                event.status === 'upcoming' ? 'bg-blue-100 text-blue-600' :
                event.status === 'ongoing' ? 'bg-green-100 text-green-600' :
                'bg-gray-100 text-gray-600'
              }`}>
                {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-800">{event.title}</h3>
              <p className="text-gray-600 mb-4">{event.description}</p>
              <div className="space-y-2 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  {new Date(event.date).toLocaleDateString()}
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  {event.location}
                </div>
              </div>
              <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderResults = () => (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Results & Achievements</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        {results.map((result) => (
          <div key={result.id} className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 text-center hover:shadow-xl transition-shadow duration-300">
            <div className="text-4xl font-bold text-blue-600 mb-2">{result.value}</div>
            <div className="text-gray-500 text-sm mb-2">{result.metric}</div>
            <h3 className="text-xl font-semibold mb-3 text-gray-800">{result.title}</h3>
            <p className="text-gray-600 mb-4">{result.description}</p>
            <div className="text-sm text-gray-500">Updated: {new Date(result.date).toLocaleDateString()}</div>
          </div>
        ))}
      </div>

      {/* Performance Chart Placeholder */}
      <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
        <h3 className="text-2xl font-semibold mb-6 text-gray-800">Performance Overview</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Trophy className="w-8 h-8 text-blue-600" />
            </div>
            <div className="text-2xl font-bold text-gray-800">25</div>
            <div className="text-sm text-gray-600">Awards Won</div>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Users className="w-8 h-8 text-teal-600" />
            </div>
            <div className="text-2xl font-bold text-gray-800">1,200</div>
            <div className="text-sm text-gray-600">People Trained</div>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Award className="w-8 h-8 text-orange-600" />
            </div>
            <div className="text-2xl font-bold text-gray-800">78</div>
            <div className="text-sm text-gray-600">Certifications</div>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <ExternalLink className="w-8 h-8 text-green-600" />
            </div>
            <div className="text-2xl font-bold text-gray-800">45</div>
            <div className="text-sm text-gray-600">Partnerships</div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderMembers = () => (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Our Team</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {members.map((member) => (
          <div key={member.id} className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 hover:scale-105">
            <img src={member.image} alt={member.name} className="w-full h-64 object-cover" />
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-1 text-gray-800">{member.name}</h3>
              <p className="text-blue-600 font-medium mb-1">{member.role}</p>
              <p className="text-gray-600 text-sm mb-4">{member.department}</p>
              <div className="space-y-2">
                <h4 className="font-medium text-gray-800">Recent Achievements:</h4>
                {member.achievements.map((achievement, index) => (
                  <div key={index} className="text-sm text-gray-600 bg-gray-50 px-3 py-1 rounded">
                    {achievement}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderAnnouncements = () => (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Latest Announcements</h2>
      
      <div className="space-y-6">
        {announcements.map((announcement) => (
          <div key={announcement.id} className="bg-white p-6 rounded-xl shadow-lg border-l-4 border border-gray-100 hover:shadow-xl transition-shadow duration-300" 
               style={{borderLeftColor: announcement.priority === 'high' ? '#dc2626' : announcement.priority === 'medium' ? '#f59e0b' : '#10b981'}}>
            <div className="flex justify-between items-start mb-3">
              <h3 className="text-xl font-semibold text-gray-800">{announcement.title}</h3>
              <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                announcement.priority === 'high' ? 'bg-red-100 text-red-600' :
                announcement.priority === 'medium' ? 'bg-yellow-100 text-yellow-600' :
                'bg-green-100 text-green-600'
              }`}>
                {announcement.priority.toUpperCase()}
              </div>
            </div>
            <p className="text-gray-600 mb-4 leading-relaxed">{announcement.content}</p>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500">{new Date(announcement.date).toLocaleDateString()}</span>
              <button className="text-blue-600 hover:text-blue-800 font-medium text-sm">Read More</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderGallery = () => (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Media Gallery</h2>
      
      <div className="flex justify-center gap-4 mb-8">
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">All</button>
        <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors">Events</button>
        <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors">Facilities</button>
        <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors">Awards</button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {galleryItems.map((item) => (
          <div key={item.id} className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 hover:scale-105">
            <img src={item.url} alt={item.title} className="w-full h-64 object-cover" />
            <div className="p-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold text-gray-800">{item.title}</h3>
                <span className="text-sm text-blue-600 bg-blue-100 px-2 py-1 rounded">{item.category}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderAchievements = () => (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Member Achievements</h2>
      
      <div className="space-y-8">
        {members.map((member) => (
          <div key={member.id} className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-start gap-6">
              <img src={member.image} alt={member.name} className="w-20 h-20 rounded-full object-cover" />
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-gray-800 mb-1">{member.name}</h3>
                <p className="text-blue-600 font-medium mb-1">{member.role}</p>
                <p className="text-gray-600 text-sm mb-4">{member.department}</p>
                <div className="space-y-2">
                  <h4 className="font-medium text-gray-800">Achievements:</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {member.achievements.map((achievement, index) => (
                      <div key={index} className="flex items-center gap-2 text-sm text-gray-600 bg-yellow-50 px-3 py-2 rounded-lg border border-yellow-200">
                        <Award className="w-4 h-4 text-yellow-600" />
                        {achievement}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeSection) {
      case 'home': return renderHome();
      case 'events': return renderEvents();
      case 'results': return renderResults();
      case 'members': return renderMembers();
      case 'announcements': return renderAnnouncements();
      case 'gallery': return renderGallery();
      case 'achievements': return renderAchievements();
      default: return renderHome();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-lg border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">IT</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">ITFT</h1>
                <p className="text-xs text-gray-600">Digital Platform</p>
              </div>
            </div>
            
            <nav className="hidden md:flex space-x-1">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveSection(item.id)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
                      activeSection === item.id
                        ? 'bg-blue-100 text-blue-700'
                        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-800'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
            
            <div className="flex items-center space-x-4">
              <button className="hidden md:block bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation */}
      <div className="md:hidden bg-white border-b border-gray-200 px-6 py-2">
        <div className="flex space-x-1 overflow-x-auto">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`flex items-center space-x-1 px-3 py-2 rounded-lg font-medium whitespace-nowrap transition-colors duration-200 ${
                  activeSection === item.id
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-sm">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content */}
      <main>
        {renderContent()}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12 mt-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">IT</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold">ITFT</h3>
                  <p className="text-sm text-gray-400">Digital Platform</p>
                </div>
              </div>
              <p className="text-gray-400">
                Empowering innovation through technology leadership and collaboration.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Services</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Projects</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Resources</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Documentation</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Training</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Support</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Downloads</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Connect</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">LinkedIn</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Twitter</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">GitHub</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Newsletter</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 ITFT Digital Platform. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;