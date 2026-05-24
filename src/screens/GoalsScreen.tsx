import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import ProgressRing from '../components/ProgressRing';
import { COLORS } from '../constants/colors';
import { useFitnessStore } from '../store/useFitnessStore';

const achievements = [
  '🏅 First 5k',
  '🔥 7 Day Streak',
  '👟 100k Total Steps',
  '🏃 Marathon Month',
];

export default function GoalsScreen() {
  const {
    steps,
    goal,
    streak,
  } = useFitnessStore();

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.title}>
        Goals & Achievements
      </Text>

      <ProgressRing
        progress={Math.min(steps / goal, 1)}
        steps={steps}
      />

      <View style={styles.goalCard}>
        <Text style={styles.goalTitle}>
          Daily Goal
        </Text>

        <Text style={styles.goalValue}>
          {goal} Steps
        </Text>
      </View>

      <View style={styles.streakCard}>
        <Text style={styles.streakTitle}>
          Current Streak
        </Text>

        <Text style={styles.streakValue}>
          🔥 {streak} Days
        </Text>
      </View>

      <Text style={styles.sectionTitle}>
        Achievements
      </Text>

      {achievements.map((item, index) => (
        <View key={index} style={styles.badge}>
          <Text style={styles.badgeText}>
            {item}
          </Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 16,
  },

  title: {
    color: 'white',
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  goalCard: {
    backgroundColor: COLORS.card,
    padding: 24,
    borderRadius: 25,
    marginBottom: 20,
  },

  goalTitle: {
    color: COLORS.textSecondary,
    fontSize: 16,
    marginBottom: 10,
  },

  goalValue: {
    color: 'white',
    fontSize: 30,
    fontWeight: 'bold',
  },

  streakCard: {
    backgroundColor: COLORS.card,
    padding: 24,
    borderRadius: 25,
    marginBottom: 30,
  },

  streakTitle: {
    color: COLORS.textSecondary,
    fontSize: 16,
    marginBottom: 10,
  },

  streakValue: {
    color: COLORS.primary,
    fontSize: 28,
    fontWeight: 'bold',
  },

  sectionTitle: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  badge: {
    backgroundColor: COLORS.card,
    padding: 20,
    borderRadius: 20,
    marginBottom: 15,
  },

  badgeText: {
    color: 'white',
    fontSize: 18,
  },
});