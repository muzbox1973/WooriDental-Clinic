import React from 'react';
import { useNavigate } from 'react-router-dom';
import { DOCTORS } from '../constants';
import Button from '../components/Button';

const Doctors: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full bg-white">
      {/* Page Header */}
      <div className="bg-secondary/30 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-neutralText mb-4">의료진 소개</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            당신의 평생 주치의가 되겠습니다.<br />
            우리치과의원은 검증된 전문 의료진이 직접 진료합니다.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="space-y-24">
          {DOCTORS.map((doctor, index) => (
            <div 
              key={doctor.id} 
              className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 items-start`}
            >
              {/* Image Section */}
              <div className="w-full md:w-5/12">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[3/4] bg-gray-100">
                  <img 
                    src={doctor.image} 
                    alt={doctor.name} 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6 md:hidden">
                    <p className="text-white text-xl font-bold">{doctor.name}</p>
                    <p className="text-gray-200 text-sm">{doctor.position}</p>
                  </div>
                </div>
              </div>

              {/* Text Section */}
              <div className="w-full md:w-7/12 flex flex-col justify-center py-4">
                <span className="text-primary font-bold tracking-wider text-sm mb-2 uppercase">
                  {doctor.specialty}
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-neutralText mb-2">
                  {doctor.name} <span className="text-lg md:text-xl font-medium text-gray-500 ml-2">{doctor.position}</span>
                </h2>
                <div className="w-20 h-1 bg-accent rounded-full mb-8"></div>
                
                <div className="mb-10">
                  <h3 className="text-xl font-bold text-neutralText mb-4">진료 철학</h3>
                  <p className="text-gray-600 text-lg leading-relaxed italic border-l-4 border-secondary pl-4">
                    "{doctor.description}"
                  </p>
                </div>

                <div className="mb-10">
                  <h3 className="text-xl font-bold text-neutralText mb-4">주요 약력</h3>
                  <ul className="space-y-3">
                    {doctor.history.map((item, i) => (
                      <li key={i} className="flex items-start text-gray-700">
                        <span className="inline-block w-2 h-2 rounded-full bg-gray-300 mt-2 mr-3 flex-shrink-0"></span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Button 
                  variant="primary" 
                  size="lg" 
                  onClick={() => navigate('/reservation')}
                  className="self-start"
                >
                  {doctor.name.split(' ')[0]} 원장에게 상담 신청
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Doctors;
