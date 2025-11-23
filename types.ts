export interface Doctor {
  id: string;
  name: string;
  position: string;
  specialty: string;
  image: string;
  description: string;
  history: string[];
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  iconName: 'Shield' | 'Clock' | 'Monitor';
  image: string;
}

export interface ReservationFormData {
  name: string;
  phone: string;
  date: string;
  time: string;
  symptom: string;
  agreement: boolean;
}

export enum TreatmentType {
  IMPLANT = '임플란트',
  ORTHODONTICS = '치아교정',
  CAVITY = '충치치료',
  WHITENING = '치아미백',
  GENERAL = '일반진료'
}
