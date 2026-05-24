import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../constants/colors';

const Header = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.greeting}>Good Morning 👋</Text>
      <Text style={styles.title}>StrideX</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    marginBottom: 20,
  },
  greeting: {
    color: COLORS.textSecondary,
    fontSize: 16,
  },
  title: {
    color: COLORS.textPrimary,
    fontSize: 30,
    fontWeight: 'bold',
  },
});

export default Header;