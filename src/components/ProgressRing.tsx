import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import * as Progress from 'react-native-progress';
import { COLORS } from '../constants/colors';

interface Props {
  progress: number;
  steps: number;
}

const ProgressRing = ({ progress, steps }: Props) => {
  return (
    <View style={styles.container}>
      <Progress.Circle
        size={220}
        progress={progress}
        thickness={14}
        color={COLORS.primary}
        unfilledColor="#233047"
        borderWidth={0}
        showsText={false}
      />

      <View style={styles.center}>
        <Text style={styles.steps}>{steps}</Text>
        <Text style={styles.label}>Steps</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 30,
  },
  center: {
    position: 'absolute',
    alignItems: 'center',
  },
  steps: {
    color: COLORS.textPrimary,
    fontSize: 42,
    fontWeight: 'bold',
  },
  label: {
    color: COLORS.textSecondary,
    fontSize: 16,
  },
});

export default ProgressRing;