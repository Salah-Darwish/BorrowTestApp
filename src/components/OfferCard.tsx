import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS, SPACING, TYPOGRAPHY } from '../theme';
import { Gift } from 'lucide-react-native';

export const OfferCard = () => {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.iconContainer}>
            <Gift color="#D42E12" size={32} />
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.title}>
            <Text style={{ fontWeight: '700' }}>New offers!</Text> Check out our partner offerings, handpicked to help you save.
          </Text>
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Check out</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: SPACING.md,
    marginVertical: SPACING.sm,
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
  content: {
    flexDirection: 'row',
  },
  iconContainer: {
    marginRight: SPACING.sm,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    ...TYPOGRAPHY.bodySmall,
    lineHeight: 20,
    color: COLORS.text,
  },
  button: {
    alignSelf: 'flex-end',
    marginTop: SPACING.sm,
  },
  buttonText: {
    ...TYPOGRAPHY.bodySmall,
    fontWeight: '700',
    color: '#00A86B', // Greenish from Figma
  },
});
