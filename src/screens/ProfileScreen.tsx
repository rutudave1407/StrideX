import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { COLORS } from '../constants/colors';
import { useFitnessStore } from '../store/useFitnessStore';

export default function ProfileScreen() {
  const {
    steps,
    calories,
    distance,
    streak,
  } = useFitnessStore();

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            R
          </Text>
        </View>

        <Text style={styles.name}>
          Rutu Dave
        </Text>

        <Text style={styles.subtitle}>
          Fitness Explorer
        </Text>
      </View>

      <View style={styles.statsCard}>
        <Text style={styles.statsTitle}>
          Live Fitness Stats
        </Text>

        <View style={styles.row}>
          <Text style={styles.label}>
            Today's Steps
          </Text>

          <Text style={styles.value}>
            {steps}
          </Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>
            Distance Walked
          </Text>

          <Text style={styles.value}>
            {distance} km
          </Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>
            Calories Burned
          </Text>

          <Text style={styles.value}>
            {calories}
          </Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>
            Current Streak
          </Text>

          <Text style={styles.value}>
            {streak} Days
          </Text>
        </View>
      </View>

      <View style={styles.settingsCard}>
        <Text style={styles.settingsTitle}>
          Settings
        </Text>

        <View style={styles.settingItem}>
          <Text style={styles.settingText}>
            Notifications
          </Text>
        </View>

        <View style={styles.settingItem}>
          <Text style={styles.settingText}>
            Dark Mode
          </Text>
        </View>

        <View style={styles.settingItem}>
          <Text style={styles.settingText}>
            Privacy
          </Text>
        </View>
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

  profileCard: {
    backgroundColor: COLORS.card,
    padding: 30,
    borderRadius: 30,
    alignItems: 'center',
    marginBottom: 25,
  },

  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },

  avatarText: {
    color: 'white',
    fontSize: 40,
    fontWeight: 'bold',
  },

  name: {
    color: 'white',
    fontSize: 28,
    fontWeight: 'bold',
  },

  subtitle: {
    color: COLORS.textSecondary,
    marginTop: 8,
  },

  statsCard: {
    backgroundColor: COLORS.card,
    padding: 25,
    borderRadius: 25,
    marginBottom: 25,
  },

  statsTitle: {
    color: 'white',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 18,
  },

  label: {
    color: COLORS.textSecondary,
    fontSize: 16,
  },

  value: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 18,
  },

  settingsCard: {
    backgroundColor: COLORS.card,
    padding: 25,
    borderRadius: 25,
    marginBottom: 50,
  },

  settingsTitle: {
    color: 'white',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  settingItem: {
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#334155',
  },

  settingText: {
    color: 'white',
    fontSize: 17,
  },
});