import React, { useState } from 'react';
import { IMAGES, CLINIC_INFO } from '../constants';
import { ReservationFormData } from '../types';
import Button from '../components/Button';
import { Check, AlertCircle } from 'lucide-react';

const Reservation: React.FC = () => {
  const [formData, setFormData] = useState<ReservationFormData>({
    name: '',
    phone: '',
    date: '',
    time: '',
    symptom: '일반진료',
    agreement: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, agreement: e.target.checked }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.agreement) {
      alert('개인정보 수집 및 이용에 동의해주세요.');
      return;
    }
    
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccessModal(true);
    }, 1500);
  };

  const closeModal = () => {
    setShowSuccessModal(false);
    setFormData({
      name: '',
      phone: '',
      date: '',
      time: '',
      symptom: '일반진료',
      agreement: false,
    });
  };

  // Get current date for min attribute
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="w-full relative">
      {/* Background Header */}
      <div 
        className="h-[300px] w-full bg-cover bg-center relative flex items-center justify-center"
        style={{ backgroundImage: `url(${IMAGES.RESERVATION_BG})` }}
      >
        <div className="absolute inset-0 bg-primary/80"></div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl font-bold text-white mb-4">온라인 상담 및 예약</h1>
          <p className="text-gray-100 text-lg">통화가 어려우신가요? 남겨주시면 확인 후 신속히 연락드리겠습니다.</p>
        </div>
      </div>

      {/* Form Section */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-20 pb-24">
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Name */}
              <div className="space-y-2">
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">성함 <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                  placeholder="홍길동"
                />
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700">연락처 <span className="text-red-500">*</span></label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                  placeholder="010-1234-5678"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Date */}
              <div className="space-y-2">
                <label htmlFor="date" className="block text-sm font-medium text-gray-700">예약 희망일</label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  min={today}
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                />
              </div>

              {/* Time */}
              <div className="space-y-2">
                <label htmlFor="time" className="block text-sm font-medium text-gray-700">예약 희망 시간</label>
                <select
                  id="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all bg-white"
                >
                  <option value="">시간 선택</option>
                  <option value="10:00">10:00</option>
                  <option value="11:00">11:00</option>
                  <option value="14:00">14:00</option>
                  <option value="15:00">15:00</option>
                  <option value="16:00">16:00</option>
                  <option value="17:00">17:00</option>
                  <option value="18:30">18:30 (야간)</option>
                </select>
              </div>
            </div>

            {/* Symptoms */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">주요 증상 및 진료 과목 <span className="text-red-500">*</span></label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {['임플란트', '충치치료', '치아교정', '사랑니', '스케일링', '검진', '턱관절', '기타'].map((type) => (
                  <label key={type} className={`
                    flex items-center justify-center p-3 rounded-lg border cursor-pointer transition-all
                    ${formData.symptom === type 
                      ? 'bg-primary text-white border-primary' 
                      : 'bg-white text-gray-600 border-gray-200 hover:border-primary'}
                  `}>
                    <input
                      type="radio"
                      name="symptom"
                      value={type}
                      checked={formData.symptom === type}
                      onChange={handleChange}
                      className="hidden"
                    />
                    <span className="text-sm font-medium">{type}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Agreement */}
            <div className="bg-gray-50 p-6 rounded-lg">
              <div className="flex items-start space-x-3">
                <input
                  type="checkbox"
                  id="agreement"
                  checked={formData.agreement}
                  onChange={handleCheckboxChange}
                  className="mt-1 w-5 h-5 text-primary border-gray-300 rounded focus:ring-primary"
                />
                <label htmlFor="agreement" className="text-sm text-gray-600 cursor-pointer select-none">
                  <span className="font-bold text-gray-800">[필수] 개인정보 수집 및 이용 동의</span><br/>
                  상담 신청을 위해 성함, 연락처 등의 개인정보를 수집하며, 수집된 정보는 상담 목적 이외의 용도로 사용되지 않습니다.
                </label>
              </div>
            </div>

            <Button 
              type="submit" 
              variant="accent" 
              size="lg" 
              fullWidth 
              disabled={isSubmitting || !formData.agreement}
            >
              {isSubmitting ? '처리중...' : '상담 신청하기'}
            </Button>

            <p className="text-center text-sm text-gray-500">
              <AlertCircle className="inline w-4 h-4 mr-1 mb-0.5" />
              급한 통증이 있거나 당일 진료를 원하시면 전화({CLINIC_INFO.phone})로 문의 바랍니다.
            </p>
          </form>
        </div>
      </div>

      {/* Success Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center shadow-2xl animate-in fade-in zoom-in duration-300">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">상담 신청 완료</h2>
            <p className="text-gray-600 mb-8">
              신청이 성공적으로 접수되었습니다.<br/>
              남겨주신 연락처로 곧 연락드리겠습니다.
            </p>
            <Button variant="primary" fullWidth onClick={closeModal}>
              확인
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Reservation;
