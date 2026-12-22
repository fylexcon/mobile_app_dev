import { Skill, Stat, Student } from '../types';

export const student: Student = {
  fullName: 'Mehmet Selim Suna',
  department: 'Bilgisayar Mühendisliği',
  grade: '3. Sınıf',
  bio: 'Mobil uygulamalar geliştirmeyi ve yeni teknolojiler öğrenmeyi seviyorum. React Native ve TypeScript ile kullanıcı dostu arayüzler tasarlıyorum.',
  avatar: require('../assets/avatar.jpg'),
};

export const initialStats: Stat[] = [
  { id: 'courses', label: 'Ders', value: 8, icon: '📚', color: '#7B1E3A' },
  { id: 'projects', label: 'Proje', value: 5, icon: '🛠️', color: '#1D4ED8' },
  { id: 'tasks', label: 'Görev', value: 12, icon: '✅', color: '#047857' },
];

export const skills: Skill[] = [
  { id: 'ts', name: 'TypeScript', level: 'İleri' },
  { id: 'rn', name: 'React Native', level: 'Orta' },
  { id: 'ai', name: 'Yapay Zeka', level: 'Orta' },
  { id: 'mobile', name: 'Mobil Uygulama', level: 'İleri' },
  { id: 'quantum', name: 'Kuantum Hesaplama', level: 'Başlangıç' },
  { id: 'git', name: 'Git & GitHub', level: 'Orta' },
];
