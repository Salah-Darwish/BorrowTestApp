import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Menu, Gift, Home, Award, List, Bell } from 'lucide-react-native';
import { COLORS, SPACING } from '../theme';
import { useAuthStore } from '../store/useAuthStore';
import { OfferCard } from '../components/OfferCard';
import { BorrowCard } from '../components/BorrowCard';
import { GameCreditBanner } from '../components/GameCreditBanner';
import { SideDrawer } from '../components/SideDrawer';

const { width } = Dimensions.get('window');

const HomeScreen = () => {
  const logout = useAuthStore((state) => state.logout);
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [scrollEnabled, setScrollEnabled] = useState(true);
  const slideAnim = useRef(new Animated.Value(-width * 0.7)).current;

  const openDrawer = () => {
    setDrawerVisible(true);
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  const closeDrawer = () => {
    Animated.timing(slideAnim, {
      toValue: -width * 0.7,
      duration: 250,
      useNativeDriver: true,
    }).start(() => setDrawerVisible(false));
  };

  return (
    <View style={styles.container}>
      <View style={styles.backgroundTop} />
      <SafeAreaView style={styles.safeArea}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={openDrawer} style={styles.headerIconContainer}>
            <Menu color={COLORS.white} size={28} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>BORROW</Text>
          <View style={styles.headerIconContainerRight}>
            <Gift color={COLORS.white} size={28} />
          </View>
        </View>

        <ScrollView
          style={styles.content}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          scrollEnabled={scrollEnabled}
        >
          <BorrowCard onSliderActive={(isActive) => setScrollEnabled(!isActive)} />
          <OfferCard />
          <GameCreditBanner />
          
          <View style={{ height: 100 }} />
        </ScrollView>

        {/* Bottom Tab Bar */}
        <View style={styles.bottomTab}>
          <TouchableOpacity style={styles.tabItem}>
            <Home color={COLORS.text} size={24} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.tabItem}>
            <Award color={COLORS.textSecondary} size={24} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.tabItem}>
            <List color={COLORS.textSecondary} size={24} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.tabItem}>
            <Bell color={COLORS.textSecondary} size={24} />
          </TouchableOpacity>
        </View>
        <View style={styles.homeIndicator} />
      </SafeAreaView>

      <SideDrawer 
        visible={drawerVisible} 
        slideAnim={slideAnim} 
        onClose={closeDrawer} 
        onLogout={logout} 
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  backgroundTop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '45%',
    backgroundColor: COLORS.primary,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
  },
  headerIconContainer: {
    width: 40,
    alignItems: 'flex-start',
    zIndex: 1,
  },
  headerIconContainerRight: {
    width: 40,
    alignItems: 'flex-end',
    zIndex: 1,
  },
  headerTitle: {
    color: COLORS.white,
    fontSize: 20,
    fontWeight: '900',
    letterSpacing: 1,
    position: 'absolute',
    left: 0,
    right: 0,
    textAlign: 'center',
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.sm,
  },
  bottomTab: {
    height: 60,
    backgroundColor: COLORS.white,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#EEE',
  },
  tabItem: {
    padding: SPACING.sm,
  },
  homeIndicator: {
    width: 140,
    height: 5,
    backgroundColor: '#000',
    borderRadius: 3,
    alignSelf: 'center',
    marginBottom: 8,
  },
});

export default HomeScreen;
