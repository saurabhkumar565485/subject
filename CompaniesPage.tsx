import { useState } from 'react';
import { Plus, Search, Filter, MapPin, Users, Calendar, DollarSign, Clock, Eye } from 'lucide-react';

interface Internship {
  id: string;
  title: string;
  company: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Remote';
  duration: string;
  stipend: string;
  skills: string[];
  posted: string;
  applications: number;
  status: 'Active' | 'Closed' | 'Draft';
}

export const CompaniesPage = () => {
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: '',
    type: 'Full-time' as const,
    duration: '',
    stipend: '',
    skills: '',
    requirements: ''
  });

  // Sample internships data
  const internships: Internship[] = [
    {
      id: '1',
      title: 'Software Development Intern',
      company: 'TechCorp India',
      location: 'Bangalore, Karnataka',
      type: 'Full-time',
      duration: '6 months',
      stipend: '₹25,000/month',
      skills: ['React', 'JavaScript', 'Node.js'],
      posted: '2 days ago',
      applications: 45,
      status: 'Active'
    },
    {
      id: '2',
      title: 'Data Analytics Intern',
      company: 'DataVision Labs',
      location: 'Mumbai, Maharashtra',
      type: 'Remote',
      duration: '4 months',
      stipend: '₹20,000/month',
      skills: ['Python', 'SQL', 'Tableau'],
      posted: '1 week ago',
      applications: 62,
      status: 'Active'
    },
    {
      id: '3',
      title: 'UI/UX Design Intern',
      company: 'Creative Solutions',
      location: 'Delhi, NCR',
      type: 'Part-time',
      duration: '3 months',
      stipend: '₹15,000/month',
      skills: ['Figma', 'Adobe XD', 'Prototyping'],
      posted: '3 days ago',
      applications: 28,
      status: 'Active'
    },
    {
      id: '4',
      title: 'Marketing Research Intern',
      company: 'Brand Dynamics',
      location: 'Pune, Maharashtra',
      type: 'Full-time',
      duration: '5 months',
      stipend: '₹18,000/month',
      skills: ['Market Research', 'Analytics', 'Communication'],
      posted: '5 days ago',
      applications: 31,
      status: 'Closed'
    }
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setShowForm(false);
    // Reset form
    setFormData({
      title: '',
      description: '',
      location: '',
      type: 'Full-time',
      duration: '',
      stipend: '',
      skills: '',
      requirements: ''
    });
  };

  const filteredInternships = internships.filter(internship => {
    const matchesSearch = internship.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         internship.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         internship.location.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = selectedFilter === 'all' || 
                         (selectedFilter === 'active' && internship.status === 'Active') ||
                         (selectedFilter === 'closed' && internship.status === 'Closed') ||
                         (selectedFilter === 'remote' && internship.type === 'Remote');
    
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold text-foreground">Company Dashboard</h1>
          <p className="text-muted-foreground mt-2">Manage internship opportunities and find talented candidates</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="btn-hero inline-flex items-center"
        >
          <Plus size={18} className="mr-2" />
          Post New Internship
        </button>
      </div>

      {/* Search and Filters */}
      <div className="bg-card rounded-xl p-6 border border-border shadow-card">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={18} />
            <input
              type="text"
              placeholder="Search internships, companies, or locations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-input rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>

          {/* Filters */}
          <div className="flex gap-2">
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={18} />
              <select
                value={selectedFilter}
                onChange={(e) => setSelectedFilter(e.target.value)}
                className="pl-10 pr-8 py-3 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent appearance-none min-w-32"
              >
                <option value="all">All</option>
                <option value="active">Active</option>
                <option value="closed">Closed</option>
                <option value="remote">Remote</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Internship Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-border">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-foreground">Post New Internship</h2>
              <button
                onClick={() => setShowForm(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Job Title *
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => handleInputChange('title', e.target.value)}
                    className="w-full px-4 py-3 border border-input rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="e.g. Software Development Intern"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Location *
                  </label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => handleInputChange('location', e.target.value)}
                    className="w-full px-4 py-3 border border-input rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="e.g. Bangalore, Karnataka"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Type *
                  </label>
                  <select
                    value={formData.type}
                    onChange={(e) => handleInputChange('type', e.target.value)}
                    className="w-full px-4 py-3 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  >
                    <option value="Full-time">Full-time</option>
                    <option value="Part-time">Part-time</option>
                    <option value="Remote">Remote</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Duration *
                  </label>
                  <input
                    type="text"
                    value={formData.duration}
                    onChange={(e) => handleInputChange('duration', e.target.value)}
                    className="w-full px-4 py-3 border border-input rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="e.g. 6 months"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Stipend *
                  </label>
                  <input
                    type="text"
                    value={formData.stipend}
                    onChange={(e) => handleInputChange('stipend', e.target.value)}
                    className="w-full px-4 py-3 border border-input rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="e.g. ₹25,000/month"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Required Skills *
                  </label>
                  <input
                    type="text"
                    value={formData.skills}
                    onChange={(e) => handleInputChange('skills', e.target.value)}
                    className="w-full px-4 py-3 border border-input rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="e.g. React, JavaScript, Node.js"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Job Description *
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  rows={4}
                  className="w-full px-4 py-3 border border-input rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                  placeholder="Describe the role, responsibilities, and what the intern will learn..."
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Requirements & Qualifications
                </label>
                <textarea
                  value={formData.requirements}
                  onChange={(e) => handleInputChange('requirements', e.target.value)}
                  rows={3}
                  className="w-full px-4 py-3 border border-input rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                  placeholder="Educational qualifications, experience level, specific requirements..."
                />
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="submit"
                  className="btn-hero flex-1"
                >
                  Post Internship
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="btn-secondary flex-1"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Internships List */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-foreground">
          Available Internships ({filteredInternships.length})
        </h2>

        {filteredInternships.length === 0 ? (
          <div className="bg-card rounded-xl p-8 border border-border text-center">
            <div className="text-muted-foreground mb-4">
              <Search size={48} className="mx-auto mb-4 opacity-50" />
              <p className="text-lg">No internships found matching your search criteria</p>
              <p className="text-sm">Try adjusting your filters or search terms</p>
            </div>
          </div>
        ) : (
          <div className="grid gap-6">
            {filteredInternships.map((internship) => (
              <div key={internship.id} className="bg-card rounded-xl p-6 border border-border shadow-card card-hover">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="text-xl font-bold text-foreground">{internship.title}</h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        internship.status === 'Active' ? 'status-active' :
                        internship.status === 'Closed' ? 'status-closed' : 'status-pending'
                      }`}>
                        {internship.status}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                      <div className="flex items-center text-muted-foreground">
                        <Users size={16} className="mr-2" />
                        {internship.company}
                      </div>
                      <div className="flex items-center text-muted-foreground">
                        <MapPin size={16} className="mr-2" />
                        {internship.location}
                      </div>
                      <div className="flex items-center text-muted-foreground">
                        <Calendar size={16} className="mr-2" />
                        {internship.duration}
                      </div>
                      <div className="flex items-center text-muted-foreground">
                        <DollarSign size={16} className="mr-2" />
                        {internship.stipend}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mt-4">
                      {internship.skills.map((skill, index) => (
                        <span key={index} className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full">
                          {skill}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between mt-4 text-sm text-muted-foreground">
                      <div className="flex items-center">
                        <Clock size={16} className="mr-1" />
                        Posted {internship.posted}
                      </div>
                      <div className="flex items-center">
                        <Eye size={16} className="mr-1" />
                        {internship.applications} applications
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2 lg:flex-col lg:w-32">
                    <button className="btn-hero text-sm py-2 px-4">
                      View Details
                    </button>
                    <button className="btn-secondary text-sm py-2 px-4">
                      Edit
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};