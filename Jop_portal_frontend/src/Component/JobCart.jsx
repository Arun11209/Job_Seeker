import React from 'react'
import { Building, MapPin, DollarSign, Clock, Heart, Share2, BookmarkPlus } from 'lucide-react';

export const JobCart = ({job, savedJobs, toggleSaveJob}) => {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6 border border-gray-100">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-start gap-4">
          <div className="text-5xl">{job.logo}</div>
          <div>
            <h3 className="text-xl font-bold text-gray-800 mb-1">{job.title}</h3>
            <div className="flex items-center gap-2 text-gray-600 mb-2">
              <Building className="w-4 h-4" />
              <span className="text-sm font-medium">{job.company}</span>
            </div>
          </div>
        </div>
        <button 
          onClick={() => toggleSaveJob(job.id)}
          className={`p-2 rounded-full transition-colors ${
            savedJobs.includes(job.id) 
              ? 'bg-red-100 text-red-600' 
              : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
          }`}
        >
          <Heart className={`w-5 h-5 ${savedJobs.includes(job.id) ? 'fill-current' : ''}`} />
        </button>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-gray-600">
          <MapPin className="w-4 h-4 text-indigo-600" />
          <span className="text-sm">{job.location}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600">
          <DollarSign className="w-4 h-4 text-green-600" />
          <span className="text-sm font-semibold">{job.salary}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600">
          <Clock className="w-4 h-4 text-orange-600" />
          <span className="text-sm">{job.type} • Posted {job.posted}</span>
        </div>
      </div>

      <p className="text-gray-600 text-sm mb-4 line-clamp-3">{job.description}</p>

      <div className="mb-4">
        <h4 className="text-sm font-semibold text-gray-700 mb-2">Key Requirements:</h4>
        <div className="flex flex-wrap gap-2">
          {job.requirements.slice(0, 3).map((req, idx) => (
            <span key={idx} className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-xs font-medium">
              {req}
            </span>
          ))}
        </div>
      </div>

      <div className="flex gap-2">
        <button className="flex-1 bg-indigo-600 text-white py-2 px-4 rounded-lg hover:bg-indigo-700 transition font-medium">
          Apply Now
        </button>
        <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
          <Share2 className="w-5 h-5 text-gray-600" />
        </button>
        <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
          <BookmarkPlus className="w-5 h-5 text-gray-600" />
        </button>
      </div>
    </div>
  )
}
