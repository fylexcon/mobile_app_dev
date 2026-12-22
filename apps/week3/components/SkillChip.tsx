import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Skill } from '../types';

interface SkillChipProps {
  skill: Skill;
}

const levelColors: Record<Skill['level'], string> = {
  'Başlangıç': '#F59E0B',
  'Orta': '#3B82F6',
  'İleri': '#10B981',
};

export const SkillChip: React.FC<SkillChipProps> = ({ skill }) => (
  <View style={styles.chip}>
    <View style={[styles.dot, { backgroundColor: levelColors[skill.level] }]} />
    <Text style={styles.name}>{skill.name}</Text>
    <Text style={styles.level}>{skill.level}</Text>
  </View>
);

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 12,
    margin: 4,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  name: {
    fontSize: 13,
    fontWeight: '600',
    color: '#111827',
  },
  level: {
    fontSize: 11,
    color: '#9CA3AF',
    marginLeft: 6,
  },
});
