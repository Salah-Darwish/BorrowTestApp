import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import { COLORS, SPACING, TYPOGRAPHY } from '../theme';

export const GameCreditBanner = () => {
  return (
    <View style={styles.combinedCard}>
      {/* Top Credit Section */}
      <TouchableOpacity style={styles.creditSection}>
        <View style={styles.creditIcon}>
          <Text style={styles.creditIconText}>L</Text>
        </View>
        <View style={styles.creditTextContainer}>
          <Text style={styles.creditLabel}>Your Available Credit</Text>
          <Text style={styles.creditAmount}>$0.00</Text>
        </View>
        <ChevronRight color={COLORS.textSecondary} size={20} />
      </TouchableOpacity>

      {/* Bottom Game Banner Section */}
      <View style={styles.gameBannerSection}>
        <View style={styles.gameImageContainer}>
          <Image source={require('../assets/Images/game.png')} style={styles.gameImage} resizeMode="contain" />
        </View>
        <View style={styles.gameTextContainer}>
          <Text style={styles.gameTitle}>Play game and earn credit{'\n'}to use as Lenme Cash</Text>
          <TouchableOpacity style={styles.earnButton}>
            <Text style={styles.earnButtonText}>Earn Now</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  combinedCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 24,
    padding: SPACING.sm,
    marginTop: SPACING.sm,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
  },
  creditSection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.sm,
    paddingBottom: SPACING.md,
  },
  creditIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFD700',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  creditIconText: {
    color: '#FFF',
    fontSize: 24,
    fontWeight: '800',
    fontStyle: 'italic',
  },
  creditTextContainer: {
    flex: 1,
  },
  creditLabel: {
    ...TYPOGRAPHY.caption,
    fontWeight: '600',
    color: COLORS.textMuted,
    marginBottom: 2,
  },
  creditAmount: {
    ...TYPOGRAPHY.h2,
    fontSize: 22,
  },
  gameBannerSection: {
    backgroundColor: COLORS.primary,
    borderRadius: 16,
    padding: SPACING.lg,
    overflow: 'hidden',
  },
  gameImageContainer: {
    alignItems: 'center',
    height: 100,
    marginBottom: SPACING.md,
  },
  gameImage: {
    width: '80%',
    height: '100%',
  },
  gameTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  gameTitle: {
    color: COLORS.white,
    fontSize: 13,
    lineHeight: 18,
    width: '65%',
  },
  earnButton: {
    backgroundColor: '#FFD700',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: 20,
  },
  earnButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
  },
});
