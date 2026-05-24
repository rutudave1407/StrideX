import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';
import Header from '../components/Header';
import ProgressRing from '../components/ProgressRing';
import StatsCard from '../components/StatsCard';
import WeeklyChart from '../components/WeeklyChart';
import { COLORS } from '../constants/colors';
import { useFitnessStore } from '../store/useFitnessStore';
import { useStepCounter } from '../hooks/useStepCounter';

export default function DashboardScreen() {
  useStepCounter();

  const {
    steps,
    goal,
    calories,
    distance,
    activeMinutes,
    streak,
  } = useFitnessStore();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Header />

        <ProgressRing
          progress={Math.min(steps / goal, 1)}
          steps={steps}
        />

        <View style={styles.goalCard}>
          <LinearGradient
            colors={['#22C55E', '#38BDF8']}
            style={styles.gradient}
          >
            <Text style={styles.goalText}>
              {Math.floor((steps / goal) * 100)}%
              Daily Goal Completed
            </Text>
          </LinearGradient>
        </View>

        <View style={styles.row}>
          <StatsCard
            title="Calories"
            value={`${calories}`}
          />

          <StatsCard
            title="Distance"
            value={`${distance} km`}
          />
        </View>

        <View style={styles.row}>
          <StatsCard
            title="Active Time"
            value={`${activeMinutes} min`}
          />

          <StatsCard
            title="Streak"
            value={`${streak} Days`}
          />
        </View>

        <View style={styles.chartContainer}>
          <Text style={styles.sectionTitle}>
            Weekly Activity
          </Text>

          <WeeklyChart />
        </View>

        <View style={styles.quoteCard}>
          <Text style={styles.quote}>
            “Small steps every day lead to big results.”
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 16,
  },

  goalCard: {
    marginBottom: 20,
  },

  gradient: {
    padding: 18,
    borderRadius: 20,
  },

  goalText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },

  chartContainer: {
    marginTop: 25,
  },

  sectionTitle: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  quoteCard: {
    backgroundColor: COLORS.card,
    padding: 20,
    borderRadius: 20,
    marginTop: 25,
    marginBottom: 40,
  },

  quote: {
    color: COLORS.textSecondary,
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center',
  },
});