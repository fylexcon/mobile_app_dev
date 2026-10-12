import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface StatCardProps {
  label: string;
  value: number;
  icon: string;
  color: string;
}

export const StatCard: React.FC<StatCardProps> = ({ label, value, icon, color }) => (
  <View style={[styles.card, { borderTopColor: color }]}>
    <Text style={styles.icon}>{icon}</Text>
    <Text style={[styles.value, { color }]}>{value}</Text>
    <Text style={styles.label}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  card: {
    flex: 1, // Kartlar satırı eşit paylaşır, sabit genişlik yok
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderTopWidth: 4,
    paddingVertical: 14,
    paddingHorizontal: 8,
    marginHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  icon: {
    fontSize: 22,
  },
  value: {
    fontSize: 24,
    fontWeight: '800',
    marginTop: 6,
  },
  label: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 2,
  },
});
