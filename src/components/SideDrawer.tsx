import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal, Animated, TouchableWithoutFeedback, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Home, Award, List, LogOut } from 'lucide-react-native';
import { COLORS, SPACING, TYPOGRAPHY } from '../theme';

const { width } = Dimensions.get('window');

interface SideDrawerProps {
  visible: boolean;
  slideAnim: Animated.Value;
  onClose: () => void;
  onLogout: () => void;
}

export const SideDrawer: React.FC<SideDrawerProps> = ({ visible, slideAnim, onClose, onLogout }) => {
  return (
    <Modal visible={visible} transparent animationType="none" onRequestClose={onClose}>
      <View style={StyleSheet.absoluteFill}>
        {/* Backdrop */}
        <TouchableWithoutFeedback onPress={onClose}>
          <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(0,0,0,0.5)' }]} />
        </TouchableWithoutFeedback>

        {/* Drawer Panel */}
        <Animated.View style={[styles.drawerContent, { transform: [{ translateX: slideAnim }] }]}>
          <SafeAreaView style={{ flex: 1 }}>
            <Text style={styles.drawerHeader}>Menu</Text>

            <View style={styles.drawerItems}>
              <TouchableOpacity style={styles.drawerItem} onPress={onClose}>
                <Home color={COLORS.text} size={24} style={styles.drawerIcon} />
                <Text style={styles.drawerItemText}>Home</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.drawerItem} onPress={onClose}>
                <Award color={COLORS.text} size={24} style={styles.drawerIcon} />
                <Text style={styles.drawerItemText}>Rewards</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.drawerItem} onPress={onClose}>
                <List color={COLORS.text} size={24} style={styles.drawerIcon} />
                <Text style={styles.drawerItemText}>Transactions</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity style={styles.logoutButton} onPress={onLogout}>
              <LogOut color={COLORS.error} size={24} />
              <Text style={styles.logoutText}>Log out</Text>
            </TouchableOpacity>
          </SafeAreaView>
        </Animated.View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  drawerContent: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    width: width * 0.7,
    backgroundColor: COLORS.white,
    paddingTop: SPACING.xxl,
    paddingHorizontal: SPACING.lg,
    shadowColor: '#000',
    shadowOffset: { width: 5, height: 0 },
    shadowOpacity: 0.2,
    elevation: 10,
  },
  drawerHeader: {
    ...TYPOGRAPHY.h1,
    fontSize: 28,
    marginBottom: SPACING.xl,
  },
  drawerItems: {
    flex: 1,
  },
  drawerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  drawerIcon: {
    marginRight: SPACING.md,
  },
  drawerItemText: {
    ...TYPOGRAPHY.body,
    fontSize: 18,
    color: COLORS.text,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.xl,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    marginBottom: SPACING.xxl,
  },
  logoutText: {
    ...TYPOGRAPHY.body,
    fontSize: 18,
    color: COLORS.error,
    fontWeight: '700',
    marginLeft: SPACING.sm,
  },
});
