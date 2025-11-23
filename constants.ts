import { Doctor, Feature } from './types';

// Image Assets
export const IMAGES = {
  HERO_BG: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=1600",
  FEATURE_1: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=400", // Dental Chair
  FEATURE_2: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&q=80&w=400", // Night City
  FEATURE_3: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=400", // Medical Equipment
  DOCTOR_MAIN: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=600", // Male Doctor
  DOCTOR_SUB_1: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400", // Female Doctor
  DOCTOR_SUB_2: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400", // Male Dentist
  RESERVATION_BG: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=1600", // Reception
};

export const DOCTORS: Doctor[] = [
  {
    id: 'doc1',
    name: '김우리 대표원장',
    position: '대표원장 / 구강악안면외과 전문의',
    specialty: '임플란트, 사랑니 발치',
    image: IMAGES.DOCTOR_MAIN,
    description: '환자의 치아를 내 치아처럼 소중하게 생각합니다. 과잉진료 없는 정직한 치료를 약속드립니다.',
    history: [
      '서울대학교 치과대학 졸업',
      '서울대학교 치과병원 구강악안면외과 전문의',
      '보건복지부 인증 구강악안면외과 전문의',
      '대한구강악안면임플란트학회 정회원',
      '전) 서울탑치과 원장'
    ]
  },
  {
    id: 'doc2',
    name: '이진료 원장',
    position: '원장 / 치과교정과 전문의',
    specialty: '치아교정, 소아교정',
    image: IMAGES.DOCTOR_SUB_1,
    description: '아름다운 미소와 기능적인 교합을 위해 1:1 맞춤 교정 치료를 진행합니다.',
    history: [
      '연세대학교 치과대학 졸업',
      '연세대학교 치과병원 교정과 인턴/레지던트',
      '보건복지부 인증 치과교정과 전문의',
      '대한치과교정학회 정회원'
    ]
  },
  {
    id: 'doc3',
    name: '박치아 원장',
    position: '원장 / 치과보존과 전문의',
    specialty: '신경치료, 충치치료, 보존치료',
    image: IMAGES.DOCTOR_SUB_2,
    description: '자연 치아를 살리는 것을 최우선으로 생각하며 섬세하게 진료합니다.',
    history: [
      '경희대학교 치과대학 졸업',
      '경희대학교 치과병원 보존과 전문의',
      '대한치과보존학회 정회원',
      '대한근관치료학회 평생회원'
    ]
  }
];

export const FEATURES: Feature[] = [
  {
    id: 'feat1',
    title: '통증 최소화 시스템',
    description: '마취부터 치료까지, 환자분의 통증과 두려움을 덜어드리기 위한 세심한 케어를 제공합니다.',
    iconName: 'Shield',
    image: IMAGES.FEATURE_1
  },
  {
    id: 'feat2',
    title: '직장인 맞춤 야간진료',
    description: '바쁜 직장인분들을 위해 매주 화/목요일은 오후 9시까지 야간 진료를 시행합니다.',
    iconName: 'Clock',
    image: IMAGES.FEATURE_2
  },
  {
    id: 'feat3',
    title: '디지털 정밀 진단',
    description: '3D CT 및 구강 스캐너 등 대학병원급 최신 장비를 통해 정확하고 안전한 진료 계획을 수립합니다.',
    iconName: 'Monitor',
    image: IMAGES.FEATURE_3
  }
];

export const CLINIC_INFO = {
  address: "서울특별시 강남구 테헤란로 123 우리타워 4층",
  phone: "02-1234-5678",
  hours: {
    weekdays: "10:00 ~ 19:00",
    night: "10:00 ~ 21:00 (화/목)",
    saturday: "10:00 ~ 14:00",
    lunch: "13:00 ~ 14:00",
    sunday: "휴진"
  }
};
