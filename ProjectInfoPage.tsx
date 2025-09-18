import { Cpu, Monitor, Server, Database, Wrench, Users, Zap, Target } from 'lucide-react';
import aiFlowchart from '@/assets/ai-flowchart.jpg';

export const ProjectInfoPage = () => {
  const techStack = [
    {
      category: "AI Engine",
      icon: Cpu,
      color: "bg-primary",
      description: "Machine Learning algorithms for candidate matching",
      technologies: ["TensorFlow", "PyTorch", "Scikit-learn", "Natural Language Processing"]
    },
    {
      category: "Frontend",
      icon: Monitor,
      color: "bg-accent",
      description: "Modern, responsive user interface",
      technologies: ["React", "TypeScript", "Tailwind CSS", "Progressive Web App"]
    },
    {
      category: "Backend",
      icon: Server,
      color: "bg-success",
      description: "Scalable server architecture",
      technologies: ["Node.js", "Express.js", "REST APIs", "Microservices"]
    },
    {
      category: "Database",
      icon: Database,
      color: "bg-warning",
      description: "Robust data management system",
      technologies: ["PostgreSQL", "MongoDB", "Redis Cache", "Data Analytics"]
    },
    {
      category: "Tools",
      icon: Wrench,
      color: "bg-destructive",
      description: "Development and deployment tools",
      technologies: ["Docker", "Kubernetes", "CI/CD Pipeline", "AWS Cloud"]
    }
  ];

  const aiFeatures = [
    {
      title: "Skill Matching Algorithm",
      description: "Advanced ML models that analyze student skills and match them with company requirements",
      icon: Target
    },
    {
      title: "Geographic Optimization",
      description: "Smart placement considering location preferences and promoting rural representation",
      icon: Users
    },
    {
      title: "Performance Analytics",
      description: "Real-time insights and recommendations for both students and companies",
      icon: Zap
    }
  ];

  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-foreground mb-4">Project Architecture</h1>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          A comprehensive AI-powered system designed to revolutionize internship matching 
          through advanced machine learning algorithms and modern web technologies.
        </p>
      </div>

      {/* AI Flowchart Visualization */}
      <section className="bg-card rounded-2xl p-8 border border-border shadow-card">
        <h2 className="text-2xl font-bold text-foreground mb-6 text-center">System Architecture Flow</h2>
        <div className="relative overflow-hidden rounded-xl">
          <img 
            src={aiFlowchart} 
            alt="AI System Architecture Flowchart"
            className="w-full h-auto object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
        </div>
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          {aiFeatures.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-xl mb-4">
                  <Icon size={20} className="text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Technology Stack */}
      <section>
        <h2 className="text-3xl font-bold text-center text-foreground mb-8">Technology Stack</h2>
        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {techStack.map((tech, index) => {
            const Icon = tech.icon;
            return (
              <div key={index} className="bg-card rounded-2xl p-6 border border-border shadow-card card-hover">
                <div className="flex items-center mb-4">
                  <div className={`p-3 rounded-lg ${tech.color} text-white mr-4`}>
                    <Icon size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-foreground">{tech.category}</h3>
                </div>
                <p className="text-muted-foreground mb-4">{tech.description}</p>
                <div className="space-y-2">
                  {tech.technologies.map((technology, techIndex) => (
                    <div key={techIndex} className="flex items-center">
                      <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                      <span className="text-sm text-foreground">{technology}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* AI Skills Chart */}
      <section className="bg-gradient-hero rounded-2xl p-8 text-white">
        <h2 className="text-3xl font-bold text-center mb-8">AI/ML Skills Assessment</h2>
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="text-xl font-semibold mb-4">Smart Skill Evaluation</h3>
            <p className="text-white/90 mb-6">
              Our AI system evaluates candidate skills across multiple dimensions to ensure 
              optimal matching with internship opportunities.
            </p>
            <div className="space-y-4">
              {[
                { skill: "Technical Skills", level: 90 },
                { skill: "Communication", level: 85 },
                { skill: "Problem Solving", level: 88 },
                { skill: "Team Collaboration", level: 92 },
                { skill: "Leadership", level: 78 }
              ].map((item, index) => (
                <div key={index}>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium">{item.skill}</span>
                    <span className="text-sm">{item.level}%</span>
                  </div>
                  <div className="w-full bg-white/20 rounded-full h-2">
                    <div 
                      className="bg-white rounded-full h-2 transition-all duration-1000"
                      style={{ width: `${item.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-48 h-48 bg-white/10 rounded-full backdrop-blur-sm border border-white/20 mb-6">
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">AI</div>
                <div className="text-lg">Powered</div>
                <div className="text-sm opacity-75">Matching System</div>
              </div>
            </div>
            <p className="text-white/80">
              Advanced algorithms process thousands of data points to create perfect matches
            </p>
          </div>
        </div>
      </section>

      {/* Implementation Phases */}
      <section className="bg-card rounded-2xl p-8 border border-border shadow-card">
        <h2 className="text-3xl font-bold text-center text-foreground mb-8">Implementation Phases</h2>
        <div className="space-y-6">
          {[
            {
              phase: "Phase 1: Foundation",
              description: "Set up core infrastructure, basic user registration, and company onboarding",
              status: "Completed",
              color: "success"
            },
            {
              phase: "Phase 2: AI Integration",
              description: "Implement machine learning algorithms for skill assessment and matching",
              status: "In Progress",
              color: "warning"
            },
            {
              phase: "Phase 3: Advanced Features",
              description: "Add geographic optimization, affirmative action algorithms, and analytics",
              status: "Planned",
              color: "muted"
            },
            {
              phase: "Phase 4: Scale & Optimize",
              description: "Performance optimization, mobile app, and nationwide deployment",
              status: "Future",
              color: "muted"
            }
          ].map((phase, index) => (
            <div key={index} className="flex items-center p-4 rounded-lg border border-border bg-background/50">
              <div className="flex-1">
                <h3 className="font-semibold text-foreground mb-1">{phase.phase}</h3>
                <p className="text-muted-foreground">{phase.description}</p>
              </div>
              <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                phase.status === 'Completed' ? 'status-active' : 
                phase.status === 'In Progress' ? 'status-pending' : 'status-closed'
              }`}>
                {phase.status}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};