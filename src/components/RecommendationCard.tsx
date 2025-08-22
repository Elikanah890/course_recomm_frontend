import React from 'react';
import { ExternalLink, Clock, MapPin, DollarSign, Briefcase } from 'lucide-react';
import { Recommendation } from '../types';

interface RecommendationCardProps {
  recommendation: Recommendation;
  index: number;
  language: string;
}

const RecommendationCard: React.FC<RecommendationCardProps> = ({ 
  recommendation, 
  index, 
  language 
}) => {
  const isSwahili = language === 'swahili';
  
  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 border-l-4 border-green-500 hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] mx-2 mb-6">
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-xl font-bold text-gray-800 leading-tight pr-4">
          {index + 1}️⃣ {recommendation.program_name}
        </h3>
        <a
          href={recommendation.university_link}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:text-blue-800 transition-colors p-2 hover:bg-blue-50 rounded-lg"
        >
          <ExternalLink className="w-6 h-6" />
        </a>
      </div>
      
      <div className="space-y-4">
        <div className="flex items-center text-gray-600">
          <Clock className="w-5 h-5 mr-3 text-green-600" />
          <span className="text-sm font-medium">
            <strong>{isSwahili ? 'Muda:' : 'Duration:'}</strong> {recommendation.duration}
          </span>
        </div>
        
        <div className="flex items-center text-gray-600">
          <MapPin className="w-5 h-5 mr-3 text-green-600" />
          <span className="text-sm font-medium">
            <strong>{isSwahili ? 'Kituo:' : 'Campus:'}</strong> {recommendation.campus}
          </span>
        </div>
        
        <div className="flex items-center text-gray-600">
          <DollarSign className="w-5 h-5 mr-3 text-green-600" />
          <span className="text-sm font-medium">
            <strong>{isSwahili ? 'Ada:' : 'Tuition:'}</strong> {recommendation.tuition}
          </span>
        </div>
        
        <div className="flex items-start text-gray-600">
          <Briefcase className="w-5 h-5 mr-3 mt-0.5 text-green-600" />
          <span className="text-sm font-medium">
            <strong>{isSwahili ? 'Njia ya Kazi:' : 'Career Path:'}</strong> {recommendation.career_path}
          </span>
        </div>
      </div>
      
      <p className="text-gray-700 text-sm mt-6 leading-relaxed bg-gray-50 p-4 rounded-lg">
        {recommendation.description}
      </p>
      
      <a
        href={recommendation.university_link}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center mt-6 text-blue-600 hover:text-blue-800 transition-colors text-sm font-medium bg-blue-50 hover:bg-blue-100 px-4 py-2 rounded-lg"
      >
        🔗 {isSwahili ? 'Tembelea' : 'Visit'} {recommendation.university_name}
        <ExternalLink className="w-4 h-4 ml-2" />
      </a>
    </div>
  );
};

export default RecommendationCard;