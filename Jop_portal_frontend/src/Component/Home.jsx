import React from 'react'
import Navbar from './Navbar';
import Footer from './Footer';
import Pagination from './Pagination';
import { JobCart } from './JobCart';
import { Search } from 'lucide-react';
import { useState } from 'react';
const Home = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [savedJobs, setSavedJobs] = useState([]);
  
  const jobsPerPage = 6;

  const demoJobs = [
    {
      id: 1,
      title: 'Senior Frontend Developer',
      company: 'Tech Solutions Inc',
      location: 'San Francisco, CA',
      salary: '$120,000 - $150,000',
      type: 'Full-time',
      posted: '2 days ago',
      description: 'We are seeking an experienced Frontend Developer to join our dynamic team. You will be responsible for building responsive web applications using React, Vue, or Angular. Strong understanding of modern JavaScript, CSS, and web performance optimization required.',
      requirements: ['5+ years React experience', 'TypeScript proficiency', 'REST API integration', 'Agile methodology'],
      logo: '💻'
    },
    {
      id: 2,
      title: 'Full Stack Engineer',
      company: 'StartupHub',
      location: 'Remote',
      salary: '$100,000 - $130,000',
      type: 'Full-time',
      posted: '1 day ago',
      description: 'Join our fast-growing startup as a Full Stack Engineer. Work on cutting-edge projects involving Node.js, React, and MongoDB. You will design and implement scalable backend services and intuitive user interfaces.',
      requirements: ['Node.js & Express', 'MongoDB expertise', 'AWS/Cloud experience', '3+ years full stack'],
      logo: '🚀'
    },
    {
      id: 3,
      title: 'UX/UI Designer',
      company: 'Creative Studios',
      location: 'New York, NY',
      salary: '$85,000 - $110,000',
      type: 'Full-time',
      posted: '3 days ago',
      description: 'Looking for a creative UX/UI Designer to craft beautiful and intuitive user experiences. You will work closely with product managers and developers to create wireframes, prototypes, and high-fidelity designs using Figma or Adobe XD.',
      requirements: ['Figma expert', 'User research skills', 'Portfolio required', '4+ years experience'],
      logo: '🎨'
    },
    {
      id: 4,
      title: 'DevOps Engineer',
      company: 'CloudTech Corp',
      location: 'Austin, TX',
      salary: '$110,000 - $140,000',
      type: 'Full-time',
      posted: '5 days ago',
      description: 'We need a skilled DevOps Engineer to manage our cloud infrastructure and CI/CD pipelines. Experience with Docker, Kubernetes, and AWS is essential. You will automate deployment processes and ensure system reliability.',
      requirements: ['Kubernetes & Docker', 'AWS/Azure certified', 'Terraform/Ansible', 'CI/CD pipelines'],
      logo: '☁️'
    },
    {
      id: 5,
      title: 'Data Scientist',
      company: 'Analytics Pro',
      location: 'Boston, MA',
      salary: '$130,000 - $160,000',
      type: 'Full-time',
      posted: '1 week ago',
      description: 'Seeking a Data Scientist to analyze complex datasets and build predictive models. You will work with Python, R, and machine learning frameworks to derive actionable insights from data.',
      requirements: ['Python & R proficiency', 'Machine Learning', 'SQL expertise', 'PhD preferred'],
      logo: '📊'
    },
    {
      id: 6,
      title: 'Mobile App Developer',
      company: 'AppMakers Ltd',
      location: 'Seattle, WA',
      salary: '$95,000 - $125,000',
      type: 'Full-time',
      posted: '4 days ago',
      description: 'Join our mobile team to build iOS and Android applications. Experience with React Native or Flutter required. You will create smooth, performant mobile experiences for millions of users.',
      requirements: ['React Native/Flutter', 'iOS & Android', 'App Store deployment', '3+ years mobile dev'],
      logo: '📱'
    },
    {
      id: 7,
      title: 'Backend Developer',
      company: 'Enterprise Systems',
      location: 'Chicago, IL',
      salary: '$105,000 - $135,000',
      type: 'Full-time',
      posted: '6 days ago',
      description: 'Looking for a Backend Developer proficient in Java or Python. You will design and implement RESTful APIs, work with microservices architecture, and optimize database performance.',
      requirements: ['Java/Python expert', 'Microservices', 'PostgreSQL/MySQL', 'API design'],
      logo: '⚙️'
    },
    {
      id: 8,
      title: 'Product Manager',
      company: 'Innovation Labs',
      location: 'Los Angeles, CA',
      salary: '$120,000 - $150,000',
      type: 'Full-time',
      posted: '2 days ago',
      description: 'We are hiring a Product Manager to lead our product strategy and roadmap. You will work cross-functionally with engineering, design, and marketing teams to deliver exceptional products.',
      requirements: ['5+ years PM experience', 'Technical background', 'Agile/Scrum', 'Stakeholder management'],
      logo: '📋'
    },
    {
      id: 9,
      title: 'Cybersecurity Analyst',
      company: 'SecureNet Inc',
      location: 'Washington, DC',
      salary: '$115,000 - $145,000',
      type: 'Full-time',
      posted: '3 days ago',
      description: 'Join our security team to protect our systems from cyber threats. You will conduct security assessments, implement security protocols, and respond to security incidents.',
      requirements: ['Security certifications', 'Penetration testing', 'SIEM tools', 'Incident response'],
      logo: '🔒'
    },
    {
      id: 10,
      title: 'Marketing Specialist',
      company: 'Brand Boost',
      location: 'Miami, FL',
      salary: '$70,000 - $90,000',
      type: 'Full-time',
      posted: '1 day ago',
      description: 'Looking for a creative Marketing Specialist to develop and execute marketing campaigns. You will manage social media, create content, and analyze campaign performance.',
      requirements: ['Digital marketing', 'SEO/SEM knowledge', 'Content creation', 'Analytics tools'],
      logo: '📢'
    },
    {
      id: 11,
      title: 'AI/ML Engineer',
      company: 'FutureTech AI',
      location: 'Remote',
      salary: '$140,000 - $180,000',
      type: 'Full-time',
      posted: '4 days ago',
      description: 'Seeking an AI/ML Engineer to build and deploy machine learning models. Work on NLP, computer vision, and deep learning projects using TensorFlow and PyTorch.',
      requirements: ['Deep Learning', 'TensorFlow/PyTorch', 'NLP/Computer Vision', 'PhD/Masters'],
      logo: '🤖'
    },
    {
      id: 12,
      title: 'Sales Engineer',
      company: 'SaaS Dynamics',
      location: 'Denver, CO',
      salary: '$90,000 - $120,000 + Commission',
      type: 'Full-time',
      posted: '5 days ago',
      description: 'Join our sales team as a Sales Engineer. You will provide technical expertise during sales presentations, create demos, and help close enterprise deals.',
      requirements: ['Technical background', 'Sales experience', 'Demo creation', 'Communication skills'],
      logo: '💼'
    }
  ];

  const filteredJobs = demoJobs.filter(job => 
    job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
    job.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalPages = Math.ceil(filteredJobs.length / jobsPerPage);
  const startIndex = (currentPage - 1) * jobsPerPage;
  const currentJobs = filteredJobs.slice(startIndex, startIndex + jobsPerPage);

  const toggleSaveJob = (jobId) => {
    setSavedJobs(prev => 
      prev.includes(jobId) 
        ? prev.filter(id => id !== jobId)
        : [...prev, jobId]
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-center">
            Find Your Dream Job Today
          </h1>
          <p className="text-xl text-center mb-8 text-indigo-100">
            Discover opportunities from top companies worldwide
          </p>

          {/* Search Bar */}
          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-lg shadow-lg p-2 flex items-center gap-2">
              <Search className="w-6 h-6 text-gray-400 ml-2" />
              <input
                type="text"
                placeholder="Search jobs, companies, or locations..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                className="flex-1 px-4 py-3 text-gray-800 outline-none"
              />
              <button className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 font-medium">
                Search
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="text-3xl font-bold text-indigo-600 mb-2">1,500+</div>
            <div className="text-gray-600">Active Jobs</div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="text-3xl font-bold text-indigo-600 mb-2">500+</div>
            <div className="text-gray-600">Companies</div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <div className="text-3xl font-bold text-indigo-600 mb-2">10,000+</div>
            <div className="text-gray-600">Happy Candidates</div>
          </div>
        </div>
      </div>

      {/* Job Listings */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-800">Available Positions</h2>
            <p className="text-gray-600 mt-1">
              Showing {startIndex + 1}-{Math.min(startIndex + jobsPerPage, filteredJobs.length)} of {filteredJobs.length} jobs
            </p>
          </div>
          <div className="text-sm text-gray-600">
            Page {currentPage} of {totalPages}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentJobs.map(job => (
            <JobCart key={job.id} job={job} savedJobs={savedJobs} toggleSaveJob={toggleSaveJob} />
          ))}
        </div>

        {filteredJobs.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No jobs found matching your search.</p>
          </div>
        )}

        {filteredJobs.length > 0 && <Pagination currentPage={currentPage} setCurrentPage={setCurrentPage} totalPages={totalPages} />}
      </div>

      <Footer />
    </div>
  )
}

export default Home