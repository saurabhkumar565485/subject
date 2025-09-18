import { ArrowRight, Users, Target, Zap, Award, TrendingUp, MapPin, Building2 } from 'lucide-react';
import heroBanner from '@/assets/hero-banner.jpg';

export const HomePage = () => {
  const highlights = [
    {
      icon: Users,
      title: "50,000+ Students",
      description: "Enrolled across various sectors",
      color: "text-primary"
    },
    {
      icon: Building2,
      title: "500+ Companies",
      description: "Partner organizations",
      color: "text-accent"
    },
    {
      icon: Award,
      title: "95% Success Rate",
      description: "Successful placements",
      color: "text-success"
    },
    {
      icon: TrendingUp,
      title: "AI-Powered Matching",
      description: "Smart candidate selection",
      color: "text-warning"
    }
  ];

  const features = [
    {
      title: "AI-Based Matching",
      description: "Our advanced machine learning algorithms match candidates with the most suitable internship opportunities based on skills, location, and preferences.",
      icon: Zap
    },
    {
      title: "Skill Assessment",
      description: "Comprehensive evaluation of technical and soft skills to ensure perfect job-candidate alignment.",
      icon: Target
    },
    {
      title: "Geographic Optimization",
      description: "Smart placement considering location preferences and promoting rural representation.",
      icon: MapPin
    }
  ];

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-2xl">
        <div className="absolute inset-0 bg-gradient-hero opacity-90"></div>
        <img 
          src={heroBanner} 
          alt="PM Internship Scheme"
          className="w-full h-96 object-cover"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white max-w-4xl px-6">
            <h1 className="text-5xl font-bold mb-6 animate-fade-in">
              Prime Minister's Internship Scheme
            </h1>
            <p className="text-xl mb-8 opacity-90 animate-slide-up">
              Empowering India's youth through AI-powered internship matching and industry exposure
            </p>
            <div className="flex gap-4 justify-center animate-scale-in">
              <button className="btn-hero">
                Get Started <ArrowRight className="ml-2" size={18} />
              </button>
              <button className="btn-secondary bg-white/20 border-white/30 text-white hover:bg-white hover:text-primary">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Highlights */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {highlights.map((item, index) => {
          const Icon = item.icon;
          return (
            <div key={index} className="card-hover bg-card rounded-xl p-6 border border-border shadow-card">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg bg-opacity-10 ${item.color}`}>
                  <Icon size={24} className={item.color} />
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-2 text-foreground">{item.title}</h3>
              <p className="text-muted-foreground">{item.description}</p>
            </div>
          );
        })}
      </section>

      {/* About Section */}
      <section className="bg-card rounded-2xl p-8 border border-border shadow-card">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-6 text-foreground">
            Transforming Career Opportunities
          </h2>
          <p className="text-lg text-muted-foreground text-center mb-8 leading-relaxed">
            The PM Internship Scheme is a revolutionary initiative that leverages artificial intelligence 
            and machine learning to create perfect matches between talented students and industry opportunities. 
            Our platform ensures optimal placement while promoting diversity and geographical representation.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-primary rounded-xl mb-4">
                    <Icon size={24} className="text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-foreground">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-gradient-hero rounded-2xl p-8 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">Ready to Start Your Journey?</h2>
        <p className="text-xl mb-6 opacity-90">
          Join thousands of students who have found their perfect internship match
        </p>
        <button className="btn-secondary bg-white text-primary hover:bg-white/90">
          Register Now <ArrowRight className="ml-2" size={18} />
        </button>
      </section>
    </div>
  );
};