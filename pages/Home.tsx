import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Clock, Monitor, ChevronRight, Star } from 'lucide-react';
import { FEATURES, DOCTORS, IMAGES, CLINIC_INFO } from '../constants';
import Button from '../components/Button';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const mainDoctor = DOCTORS[0];

  const FeatureIcon = ({ name }: { name: string }) => {
    switch(name) {
      case 'Shield': return <Shield className="w-8 h-8 text-primary" />;
      case 'Clock': return <Clock className="w-8 h-8 text-primary" />;
      case 'Monitor': return <Monitor className="w-8 h-8 text-primary" />;
      default: return null;
    }
  };

  return (
    <div className="w-full">
      {/* Section 1: Hero */}
      <section className="relative w-full h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${IMAGES.HERO_BG})` }}
        >
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center sm:text-left">
          <div className="max-w-2xl">
            <span className="inline-block px-4 py-2 rounded-full bg-primary/90 text-white text-sm font-medium mb-4 backdrop-blur-sm">
              화·목 오후 9시까지 야간진료
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              퇴근 후에도 여유롭게,<br />
              <span className="text-secondary">아프지 않은 우리치과</span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-100 mb-8 leading-relaxed shadow-sm">
              바쁜 당신을 위한 맞춤형 진료 시스템.<br />
              과잉 진료 없는 정직한 치료를 약속드립니다.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                variant="accent" 
                size="lg" 
                onClick={() => navigate('/reservation')}
                className="shadow-lg"
              >
                간편 예약 상담하기
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="bg-white/10 text-white border-white hover:bg-white hover:text-primary backdrop-blur-sm"
                onClick={() => navigate('/doctors')}
              >
                의료진 소개 보기
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Why Us (Features) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-primary font-bold tracking-wide uppercase text-sm mb-2">WHY CHOOSE US</h2>
            <h3 className="text-3xl font-bold text-neutralText">우리치과의 특별한 약속</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {FEATURES.map((feature) => (
              <div 
                key={feature.id} 
                className="bg-neutralBg rounded-2xl p-8 hover:-translate-y-2 transition-transform duration-300 border border-gray-100 shadow-sm"
              >
                <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center mb-6 shadow-md text-primary">
                  <FeatureIcon name={feature.iconName} />
                </div>
                <h4 className="text-xl font-bold mb-3 text-neutralText">{feature.title}</h4>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Medical Team Preview */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="w-full md:w-1/2 relative">
              <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-xl">
                <img 
                  src={mainDoctor.image} 
                  alt={mainDoctor.name} 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-48 bg-white p-6 rounded-xl shadow-lg hidden lg:block">
                <div className="flex items-center space-x-1 mb-2">
                  <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                </div>
                <p className="text-sm font-medium text-gray-800">환자 만족도 최우수</p>
              </div>
            </div>
            
            <div className="w-full md:w-1/2">
              <h2 className="text-primary font-bold tracking-wide uppercase text-sm mb-2">MEDICAL TEAM</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-neutralText mb-6">
                "환자의 치아를<br />내 치아처럼 소중하게"
              </h3>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                안녕하세요. 대표원장 {mainDoctor.name}입니다.<br />
                병원을 찾는 발걸음이 무겁지 않도록, 따뜻한 소통과<br />
                정직한 진료로 평생 주치의가 되어드리겠습니다.
              </p>
              
              <div className="space-y-4 mb-8">
                {mainDoctor.history.slice(0, 3).map((item, idx) => (
                  <div key={idx} className="flex items-center space-x-3 text-gray-700">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <Button 
                variant="outline" 
                onClick={() => navigate('/doctors')}
                className="group"
              >
                의료진 소개 더보기
                <ChevronRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Location & Info */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Map Placeholder */}
            <div className="bg-gray-100 rounded-2xl h-[400px] flex items-center justify-center relative overflow-hidden group">
               {/* Simulate Map with Image */}
               <img 
                  src="https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?auto=format&fit=crop&q=80&w=800"
                  alt="지도 위치"
                  className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
               />
               <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-white/90 backdrop-blur-sm p-6 rounded-xl shadow-lg text-center">
                    <p className="font-bold text-lg mb-2 text-neutralText">{CLINIC_INFO.address}</p>
                    <a 
                      href={`https://map.google.com/?q=${CLINIC_INFO.address}`} 
                      target="_blank" 
                      rel="noreferrer"
                      className="text-primary hover:text-primaryDark font-medium underline"
                    >
                      지도 크게 보기
                    </a>
                  </div>
               </div>
            </div>

            {/* Time Table */}
            <div className="flex flex-col justify-center">
               <h3 className="text-2xl font-bold mb-6 text-neutralText">진료 시간 안내</h3>
               <div className="bg-neutralBg rounded-2xl p-8 border border-gray-100">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center border-b border-gray-200 pb-4">
                      <span className="font-medium text-gray-600">평일</span>
                      <span className="font-bold text-lg text-neutralText">{CLINIC_INFO.hours.weekdays}</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-gray-200 pb-4">
                      <div className="flex items-center">
                        <span className="font-medium text-primary">화 / 목</span>
                        <span className="ml-2 px-2 py-0.5 rounded bg-primary/10 text-primary text-xs font-bold">야간진료</span>
                      </div>
                      <span className="font-bold text-lg text-primary">{CLINIC_INFO.hours.night}</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-gray-200 pb-4">
                      <span className="font-medium text-gray-600">토요일</span>
                      <span className="font-bold text-lg text-neutralText">{CLINIC_INFO.hours.saturday}</span>
                    </div>
                    <div className="flex justify-between items-center pt-2">
                      <span className="font-medium text-gray-600">점심시간</span>
                      <span className="text-gray-800">{CLINIC_INFO.hours.lunch}</span>
                    </div>
                  </div>
                  <div className="mt-8">
                     <p className="text-sm text-gray-500 mb-4">* 일요일 및 공휴일은 휴진입니다.</p>
                     <Button fullWidth variant="primary" onClick={() => navigate('/reservation')}>
                       진료 예약 바로가기
                     </Button>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
