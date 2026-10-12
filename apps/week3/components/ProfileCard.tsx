import React from 'react';
import { Image, ImageSourcePropType, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

interface ProfileCardProps {
  avatar: ImageSourcePropType;
  grade: string;
  bio: string;
}

export const ProfileCard: React.FC<ProfileCardProps> = ({ avatar, grade, bio }) => {
  // Avatar boyutu ekran genişliğine göre ölçeklenir (sabit width yerine)
  const { width } = useWindowDimensions();
  const avatarSize = Math.min(width * 0.32, 160);

  return (
    <View style={styles.card}>
      <Image
        source={avatar}
        style={[styles.avatar, { width: avatarSize, height: avatarSize, borderRadius: avatarSize / 2 }]}
      />
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{grade}</Text>
      </View>
      <Text style={styles.bio}>{bio}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  avatar: {
    borderWidth: 3,
    borderColor: '#7B1E3A',
    backgroundColor: '#E5E7EB',
  },
  badge: {
    marginTop: 12,
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: '#FDF2F5',
  },
  badgeText: {
    color: '#7B1E3A',
    fontSize: 12,
    fontWeight: '600',
  },
  bio: {
    marginTop: 12,
    fontSize: 14,
    lineHeight: 21,
    color: '#4B5563',
    textAlign: 'center',
  },
});
