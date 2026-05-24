import React from 'react';
import { Dimensions } from 'react-native';
import { BarChart } from 'react-native-chart-kit';
import { weeklySteps } from '../constants/mockData';

const WeeklyChart = () => {
  return (
    <BarChart
      data={{
        labels: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
        datasets: [{ data: weeklySteps }],
      }}
      width={Dimensions.get('window').width - 30}
      height={240}
      fromZero
      yAxisLabel=""
      yAxisSuffix=""
      chartConfig={{
        backgroundGradientFrom: '#1E293B',
        backgroundGradientTo: '#1E293B',
        decimalPlaces: 0,
        color: () => '#22C55E',
        labelColor: () => '#94A3B8',
      }}
      style={{
        borderRadius: 20,
        marginTop: 20,
      }}
    />
  );
};

export default WeeklyChart;