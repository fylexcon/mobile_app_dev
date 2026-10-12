import { ImageSourcePropType } from 'react-native';

// Öğrenci profili (Header + ProfileCard)
export interface Student {
  fullName: string;
  department: string;
  grade: string;
  bio: string;
  avatar: ImageSourcePropType;
}

// Tek bir istatistik kartı verisi (StatCard)
export interface Stat {
  id: string;
  label: string;
  value: number;
  icon: string;
  color: string;
}

// Yetenek / ilgi alanı verisi (SkillChip)
export interface Skill {
  id: string;
  name: string;
  level: 'Başlangıç' | 'Orta' | 'İleri';
}
