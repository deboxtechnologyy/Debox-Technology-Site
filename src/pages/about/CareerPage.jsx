import React, { useState ,useEffect } from 'react';
import { Search, MapPin, Briefcase, Clock, ChevronRight, Users, Code, Headphones, BarChart, Shield, Database, Laptop, X, Upload } from 'lucide-react';

export default function CareerPage() {
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    experience: '',
    resume: null,
    coverLetter: ''
  });

  const departments = [
    { id: 'all', name: 'All Positions', icon: Briefcase, count: 12 },
    { id: 'web-dev', name: 'Web Development', icon: Code, count: 4 },
    { id: 'mobile-dev', name: 'Mobile Development', icon: Laptop, count: 2 },
    { id: 'data', name: 'Data & Analytics', icon: BarChart, count: 2 },
    { id: 'sales', name: 'IT Sales', icon: Users, count: 2 },
    { id: 'support', name: 'IT Support', icon: Headphones, count: 1 },
    { id: 'security', name: 'Cybersecurity', icon: Shield, count: 1 },
  ];

  const jobs = [
    {
      id: 1,
      title: 'Senior Full Stack Developer',
      department: 'web-dev',
      location: 'Noida,UP',
      type: 'Full-time',
      experience: '2+ years',
      description: 'Build scalable web applications using modern frameworks and technologies.',
      skills: ['React', 'Node.js', 'TypeScript', 'AWS']
    },
    {
      id: 2,
      title: 'Frontend Developer',
      department: 'web-dev',
      location: 'Noida, UP',
      type: 'Full-time',
      experience: '1+ years',
      description: 'Create beautiful and responsive user interfaces with modern web technologies.',
      skills: ['React', 'Vue.js', 'Tailwind CSS', 'JavaScript']
    },
    {
      id: 3,
      title: 'Backend Developer',
      department: 'web-dev',
      location: 'Noida, UP',
      type: 'Full-time',
      experience: '2+ years',
      description: 'Design and implement robust server-side applications and APIs.',
      skills: ['NodeJs', 'Django', 'PostgreSQL']
    },
    {
      id: 6,
      title: 'React Native Developer',
      department: 'mobile-dev',
      location: 'Noida,UP',
      type: 'Full-time',
      experience: '3+ years',
      description: 'Build cross-platform mobile applications using React Native.',
      skills: ['React Native', 'JavaScript','API Integration']
    },
    {
      id: 7,
      title: 'Data Analyst',
      department: 'data',
      location: 'Noida,UP',
      type: 'Full-time',
      experience: '2+ years',
      description: 'Transform data into actionable insights for business decisions.',
      skills: ['SQL', 'Python', 'Tableau', 'Excel']
    },
    {
      id: 9,
      title: 'IT Sales Executive',
      department: 'sales',
      location: 'Noida,UP',
      type: 'Full-time',
      experience: '3+ years',
      description: 'Drive revenue growth by selling enterprise IT solutions.',
      skills: ['B2B Sales', 'CRM', 'Negotiation', 'Client Relations']
    },
  ];

  const filteredJobs = jobs.filter(job => {
    const matchesDepartment = selectedDepartment === 'all' || job.department === selectedDepartment;
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesDepartment && matchesSearch;
  });

  const openModal = (job) => {
    setSelectedJob(job);
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedJob(null);
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      experience: '',
      resume: null,
      coverLetter: ''
    });
    document.body.style.overflow = 'unset';
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setFormData(prev => ({
      ...prev,
      resume: file
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Yahan aap form data ko backend ya API mein send kar sakte hain
    console.log('Form submitted:', formData);
    alert('Application submitted successfully!');
    closeModal();
  };

    useEffect(() => {
      window.scrollTo(0, 0);
    }, []);

  return (
    <div className="min-h-screen bg-black text-gray-100">
      {/* Header */}
      <style jsx>
        {`
                @import url("https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700&family=Rajdhani:wght@400;700&family=Exo+2:wght@400;700&display=swap");
`}
      </style>
    
  <div className="relative mb-8 sm:mb-12 lg:mb-16 rounded-xl sm:rounded-2xl overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&h=400&fit=crop"
              alt="Contact Banner"
              className="w-full h-full object-cover"
            />
            {/* Black Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/60"></div>
          </div>

          {/* Content on top of image */}
          <div className="relative z-10 text-center py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 mt-20">
            <h1
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-300 mb-4 sm:mb-6 "
              style={{
                fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif",
              }}
            >
           Career page
            </h1>
            <p
              className="text-gray-300 max-w-3xl mx-auto leading-relaxed text-xs sm:text-sm px-2"
              style={{
                fontFamily: "'inter',sans-serif",
              }}
            >
              Have a question, idea, or project in mind? We'd love to hear from
              you. Reach out to us anytime and our team will get back to you
              with the right support, guidance, and solutions you need.
            </p>
          </div>
        </div>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar - Departments */}
          <div className="lg:col-span-1">
            <div className="bg-gray-900  p-6 border border-gray-800 sticky top-24">
              <h3 className="text-lg font-semibold mb-4 text-gray-100">Departments</h3>
              <div className="space-y-2">
                {departments.map((dept) => {
                  const Icon = dept.icon;
                  return (
                    <button
                      key={dept.id}
                      onClick={() => setSelectedDepartment(dept.id)}
                      className={`w-full flex items-center justify-between p-3  transition-all ${
                        selectedDepartment === dept.id
                          ? 'bg-gradient-to-r from-[#4795FE] to-[#529FFF] text-white shadow-lg'
                          : 'bg-gray-800 text-gray-300 hover:bg-gray-750'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <Icon className="w-5 h-5" />
                        <span className="text-sm font-medium">{dept.name}</span>
                      </div>
                      <span className={`text-xs px-2 py-1  ${
                        selectedDepartment === dept.id
                          ? 'bg-white/20'
                          : 'bg-gray-700'
                      }`}>
                        {dept.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Job Listings */}
          <div className="lg:col-span-3">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-xl font-semibold text-gray-100" style={{
                fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif",
              }}>
                {filteredJobs.length} {filteredJobs.length === 1 ? 'Position' : 'Positions'} Available
              </h3>
            </div>

            <div className="space-y-4">
              {filteredJobs.map((job) => (
                <div
                  key={job.id}
                  className="bg-gray-900  p-6 border border-gray-800 hover:border-[#4795FE] transition-all group"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h4 className="text-xl font-semibold text-gray-100 mb-2 group-hover:text-[#4795FE] transition-colors" style={{
                fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif",
              }}>
                        {job.title}
                      </h4>
                      <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                        <div className="flex items-center space-x-2">
                          <MapPin className="w-4 h-4" />
                          <span>{job.location}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Briefcase className="w-4 h-4" />
                          <span>{job.type}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Clock className="w-4 h-4" />
                          <span>{job.experience}</span>
                        </div>
                      </div>
                    </div>
                    <button 
                      onClick={() => openModal(job)}
                      className="ml-4 p-2  bg-gradient-to-r from-[#4795FE] to-[#529FFF] text-white hover:shadow-lg hover:shadow-[#4795FE]/50 transition-all"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>

                  <p className="text-gray-300 mb-4">{job.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {job.skills.map((skill, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 text-xs font-medium bg-gray-800 text-[#529FFF]  border border-gray-700"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}

              {filteredJobs.length === 0 && (
                <div className="text-center py-12">
                  <Database className="w-16 h-16 mx-auto text-gray-700 mb-4" />
                  <h3 className="text-xl font-semibold text-gray-400 mb-2">No positions found</h3>
                  <p className="text-gray-500">Try adjusting your search or filter criteria</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Application Modal */}
      {isModalOpen && selectedJob && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-gray-900 border border-gray-800 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="sticky top-0 bg-gray-900 border-b border-gray-800 p-6 flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-bold text-gray-100" style={{
                  fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif",
                }}>
                  Apply for {selectedJob.title}
                </h3>
                <p className="text-gray-400 mt-1">{selectedJob.location} • {selectedJob.type}</p>
              </div>
              <button
                onClick={closeModal}
                className="p-2 hover:bg-gray-800 rounded-full transition-colors"
              >
                <X className="w-6 h-6 text-gray-400" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Full Name */}
                <div>
                  <label htmlFor="fullName" className="block text-sm font-medium text-gray-300 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 text-gray-100 focus:outline-none focus:ring-2 focus:ring-[#4795FE] focus:border-transparent"
                    placeholder="Enter your full name"
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 text-gray-100 focus:outline-none focus:ring-2 focus:ring-[#4795FE] focus:border-transparent"
                    placeholder="your.email@example.com"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 text-gray-100 focus:outline-none focus:ring-2 focus:ring-[#4795FE] focus:border-transparent"
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>

                {/* Years of Experience */}
                <div>
                  <label htmlFor="experience" className="block text-sm font-medium text-gray-300 mb-2">
                    Years of Experience *
                  </label>
                  <select
                    id="experience"
                    name="experience"
                    required
                    value={formData.experience}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 text-gray-100 focus:outline-none focus:ring-2 focus:ring-[#4795FE] focus:border-transparent"
                  >
                    <option value="">Select experience</option>
                    <option value="0-1">0-1 years</option>
                    <option value="1-2">1-2 years</option>
                    <option value="2-5">2-5 years</option>
                    <option value="5-10">5-10 years</option>
                    <option value="10+">10+ years</option>
                  </select>
                </div>

                {/* Resume Upload */}
                <div>
                  <label htmlFor="resume" className="block text-sm font-medium text-gray-300 mb-2">
                    Upload Resume *
                  </label>
                  <div className="relative">
                    <input
                      type="file"
                      id="resume"
                      name="resume"
                      required
                      onChange={handleFileChange}
                      accept=".pdf,.doc,.docx"
                      className="hidden"
                    />
                    <label
                      htmlFor="resume"
                      className="w-full px-4 py-3 bg-gray-800 border border-gray-700 text-gray-400 flex items-center justify-between cursor-pointer hover:border-[#4795FE] transition-colors"
                    >
                      <span className="flex items-center space-x-2">
                        <Upload className="w-5 h-5" />
                        <span>{formData.resume ? formData.resume.name : 'Choose file (PDF, DOC, DOCX)'}</span>
                      </span>
                    </label>
                  </div>
                </div>

                {/* Cover Letter */}
                <div>
                  <label htmlFor="coverLetter" className="block text-sm font-medium text-gray-300 mb-2">
                    Cover Letter (Optional)
                  </label>
                  <textarea
                    id="coverLetter"
                    name="coverLetter"
                    rows="5"
                    value={formData.coverLetter}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 text-gray-100 focus:outline-none focus:ring-2 focus:ring-[#4795FE] focus:border-transparent resize-none"
                    placeholder="Tell us why you're a great fit for this position..."
                  />
                </div>

                {/* Submit Buttons */}
                <div className="flex gap-4 pt-4">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="flex-1 px-6 py-3 bg-gray-800 text-gray-300 font-semibold hover:bg-gray-700 transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-[#4795FE] to-[#529FFF] text-white font-semibold hover:shadow-lg hover:shadow-[#4795FE]/50 transition-all"
                  >
                    Submit Application
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

   
    </div>
  );
}