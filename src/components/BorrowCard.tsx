import React, { useState } from 'react';
import { View, Text, StyleSheet, Switch, TouchableOpacity, Dimensions } from 'react-native';
import { Bitcoin, ArrowRight } from 'lucide-react-native';
import CircularSlider from './CircularSlider';
import { COLORS, SPACING, TYPOGRAPHY } from '../theme';

const { width } = Dimensions.get('window');

interface BorrowCardProps {
  onSliderActive?: (isActive: boolean) => void;
}

export const BorrowCard: React.FC<BorrowCardProps> = ({ onSliderActive }) => {
  const [borrowAmount, setBorrowAmount] = useState(50);
  const [isCryptoOwner, setIsCryptoOwner] = useState(false);

  return (
    <View style={styles.borrowCard}>
      <Text style={styles.borrowTitle}>How much would you like to borrow?</Text>

      <View style={styles.cryptoToggle}>
        <View style={styles.cryptoInfo}>
          <View style={styles.bitcoinIcon}>
            <Bitcoin color={COLORS.white} size={16} />
          </View>
          <View>
            <Text style={styles.cryptoTitle}>Do you own crypto?</Text>
            <Text style={styles.cryptoSubtitle}>Increase your limit up to $10,000</Text>
          </View>
        </View>
        <Switch
          value={isCryptoOwner}
          onValueChange={setIsCryptoOwner}
          trackColor={{ false: '#767577', true: COLORS.primary }}
          thumbColor={COLORS.white}
        />
      </View>

      <View style={styles.sliderContainer}>
        <CircularSlider
          min={50}
          max={200}
          value={borrowAmount}
          onChange={setBorrowAmount}
          onActive={onSliderActive}
        />
        <View style={styles.rangeLabels}>
          <Text style={styles.rangeText}>$50</Text>
          <Text style={styles.rangeText}>$5000</Text>
        </View>
      </View>

      <View style={styles.footerRow}>
        <View>
          <Text style={styles.footerLabel}>Total amount</Text>
          <Text style={styles.footerValue}>
            with applicable <Text style={styles.feesLink}>fees:</Text> <Text style={{ fontWeight: '700' }}>${(borrowAmount * 1.062).toFixed(2)}</Text>
          </Text>
        </View>
        <TouchableOpacity style={styles.nextButton}>
          <ArrowRight color={COLORS.white} size={24} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  borrowCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 24,
    padding: SPACING.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 10,
    marginBottom: SPACING.md,
  },
  borrowTitle: {
    ...TYPOGRAPHY.h2,
    fontSize: 18,
    marginBottom: SPACING.lg,
  },
  cryptoToggle: {
    backgroundColor: '#F9F9F9',
    borderRadius: 16,
    padding: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.xl,
  },
  cryptoInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bitcoinIcon: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#333',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.sm,
  },
  cryptoTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
  },
  cryptoSubtitle: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  sliderContainer: {
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  rangeLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: width * 0.5,
    marginTop: -SPACING.lg,
  },
  rangeText: {
    ...TYPOGRAPHY.caption,
    fontSize: 16,
    color: COLORS.textSecondary,
    marginTop: SPACING.xxxl,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: SPACING.md,
  },
  footerLabel: {
    ...TYPOGRAPHY.bodySmall,
    fontWeight: '700',
  },
  footerValue: {
    ...TYPOGRAPHY.bodySmall,
    color: COLORS.textMuted,
  },
  feesLink: {
    color: COLORS.primary,
    textDecorationLine: 'underline',
  },
  nextButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#333',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
