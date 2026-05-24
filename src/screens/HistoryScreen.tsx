import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { COLORS } from '../constants/colors';
import WeeklyChart from '../components/WeeklyChart';
import { useFitnessStore } from '../store/useFitnessStore';

export default function HistoryScreen() {
  const {
    steps,
    calories,
    distance,
    activeMinutes,
  } = useFitnessStore();

  const historyData = [
    {
      day: 'Today',
      steps,
    },
    {
      day: 'Calories',
      steps: calories,
    },
    {
      day: 'Distance',
      steps: distance,
    },
    {
      day: 'Active Minutes',
      steps: activeMinutes,
    },
  ];

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.title}>
        Activity History
      </Text>

      <WeeklyChart />

      <View style={styles.list}>
        {historyData.map((item, index) => (
          <View key={index} style={styles.card}>
            <Text style={styles.day}>
              {item.day}
            </Text>

            <Text style={styles.steps}>
              {item.steps}
            </Text>
          </View>
        ))}
      </View>

      <View style={styles.summary}>
        <Text style={styles.summaryTitle}>
          Today's Total Steps
        </Text>

        <Text style={styles.summarySteps}>
          {steps}
        </Text>
      </View>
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

  list: {
    marginTop: 25,
  },

  card: {
    backgroundColor: COLORS.card,
    padding: 20,
    borderRadius: 20,
    marginBottom: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  day: {
    color: COLORS.textPrimary,
    fontSize: 18,
  },

  steps: {
    color: COLORS.primary,
    fontWeight: 'bold',
    fontSize: 18,
  },

  summary: {
    backgroundColor: COLORS.card,
    padding: 25,
    borderRadius: 25,
    marginTop: 20,
    marginBottom: 40,
  },

  summaryTitle: {
    color: COLORS.textSecondary,
    fontSize: 16,
    marginBottom: 10,
  },

  summarySteps: {
    color: 'white',
    fontSize: 34,
    fontWeight: 'bold',
  },
});