import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import { Header } from './components/Header';
import { ProfileCard } from './components/ProfileCard';
import { StatCard } from './components/StatCard';
import { SkillChip } from './components/SkillChip';
import { AppButton } from './components/AppButton';
import { initialStats, skills, student } from './data/profile';
import { Stat } from './types';

export default function App() {
  const [stats, setStats] = useState<Stat[]>(initialStats);

  const completeTask = () => {
    setStats((prev) =>
      prev.map((stat) => (stat.id === 'tasks' ? { ...stat, value: stat.value + 1 } : stat))
    );
  };

  const contact = () => {
    Alert.alert('İletişim', `${student.fullName} ile iletişime geçme isteğin iletildi!`, [
      { text: 'Tamam' },
    ]);
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <StatusBar style="light" />
        <Header title={student.fullName} subtitle={student.department} />

        <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <ProfileCard avatar={student.avatar} grade={student.grade} bio={student.bio} />

          <Text style={styles.sectionTitle}>İstatistikler</Text>
          <View style={styles.statsRow}>
            {stats.map((stat) => (
              <StatCard
                key={stat.id}
                label={stat.label}
                value={stat.value}
                icon={stat.icon}
                color={stat.color}
              />
            ))}
          </View>

          <Text style={styles.sectionTitle}>Yetenekler / İlgi Alanları</Text>
          <View style={styles.skillsWrap}>
            {skills.map((skill) => (
              <SkillChip key={skill.id} skill={skill} />
            ))}
          </View>

          <AppButton title="Görev Tamamla (+1)" onPress={completeTask} />
          <AppButton title="İletişime Geç" variant="outline" onPress={contact} />
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#7B1E3A', // Status bar arkası header ile aynı renk
  },
  scroll: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  content: {
    flexGrow: 1,
    backgroundColor: '#F3F4F6',
    padding: 16,
    paddingBottom: 40,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
    marginTop: 24,
    marginBottom: 10,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: -4, // StatCard'ların yatay margin'ini dengeler
  },
  skillsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
    marginHorizontal: -4,
  },
});
