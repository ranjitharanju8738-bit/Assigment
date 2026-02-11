import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Switch,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { userStorage, authStorage, cartStorage } from '../services/storage';

export default function ProfileScreen() {
  const navigation = useNavigation();
  const [user, setUser] = useState(null);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [darkModeEnabled, setDarkModeEnabled] = useState(false);
  const [language, setLanguage] = useState('English');

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    const userData = await userStorage.getUser();
    setUser(userData);
  };

  const handleLogout = async () => {
    // Clear storage and navigate
    await authStorage.clearAuth();
    await userStorage.clearUser();
    await cartStorage.clearCart();
    navigation.replace('Auth');
  };

  const handleDeleteAccount = async () => {
    // Clear storage and navigate
    await authStorage.clearAuth();
    await userStorage.clearUser();
    await cartStorage.clearCart();
    navigation.replace('Auth');
  };

  const handleLanguageChange = () => {
    const languages = ['English', 'Hindi', 'Tamil', 'Telugu', 'Marathi'];
    const currentIndex = languages.indexOf(language);
    const nextIndex = (currentIndex + 1) % languages.length;
    setLanguage(languages[nextIndex]);
  };

  const handleNotificationsPress = () => {
    setNotificationsEnabled(!notificationsEnabled);
  };

  const handleDarkModePress = () => {
    setDarkModeEnabled(!darkModeEnabled);
  };

  const MenuItem = ({ icon, title, subtitle, value, onPress, showSwitch = false }) => (
    <TouchableOpacity 
      style={styles.menuItem} 
      onPress={onPress}
      disabled={showSwitch}
    >
      <View style={styles.menuItemLeft}>
        <Text style={styles.menuIcon}>{icon}</Text>
        <View>
          <Text style={styles.menuTitle}>{title}</Text>
          {subtitle && <Text style={styles.menuSubtitle}>{subtitle}</Text>}
        </View>
      </View>
      {showSwitch ? (
        <Switch
          value={title === 'Notifications' ? notificationsEnabled : darkModeEnabled}
          onValueChange={(value) => {
            if (title === 'Notifications') {
              setNotificationsEnabled(value);
            } else {
              setDarkModeEnabled(value);
            }
          }}
          trackColor={{ false: '#ddd', true: '#007AFF' }}
          thumbColor="#fff"
        />
      ) : (
        <View style={styles.menuRight}>
          <Text style={styles.menuValue}>{value || '›'}</Text>
        </View>
      )}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profile</Text>
      </View>

      <ScrollView style={styles.scrollView}>
        <View style={styles.profileSection}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {user?.name ? user.name.charAt(0).toUpperCase() : 'G'}
            </Text>
          </View>
          <View style={styles.userInfo}>
            <Text style={styles.userName}>
              {user?.name || 'Guest User'}
            </Text>
            <Text style={styles.userEmail}>
              {user?.email || 'guest@example.com'}
            </Text>
          </View>
        </View>

        <View style={styles.menuSection}>
          <Text style={styles.sectionTitle}>Settings</Text>
          <MenuItem
            icon="🔔"
            title="Notifications"
            showSwitch={true}
            onPress={handleNotificationsPress}
          />
          <MenuItem
            icon="🌙"
            title="Dark Mode"
            showSwitch={true}
            onPress={handleDarkModePress}
          />
          <MenuItem
            icon="🌍"
            title="Language"
            subtitle={language}
            onPress={handleLanguageChange}
          />
          <MenuItem
            icon="💳"
            title="Payment Methods"
            subtitle="Add payment method"
          />
          <MenuItem
            icon="📍"
            title="Shipping Addresses"
            subtitle="Manage addresses"
          />
        </View>

        <View style={styles.menuSection}>
          <Text style={styles.sectionTitle}>Support</Text>
          <MenuItem
            icon="❓"
            title="Help Center"
            subtitle="FAQs and support"
          />
          <MenuItem
            icon="📧"
            title="Contact Us"
            subtitle="Get in touch"
          />
          <MenuItem
            icon="⭐"
            title="Rate App"
            subtitle="Share feedback"
          />
        </View>

        <View style={styles.menuSection}>
          <Text style={styles.sectionTitle}>Account</Text>
          <MenuItem
            icon="🔒"
            title="Privacy Policy"
            subtitle="View policy"
          />
          <MenuItem
            icon="📄"
            title="Terms of Service"
            subtitle="View terms"
          />
        </View>

        <View style={styles.logoutSection}>
          <TouchableOpacity 
            style={styles.logoutButton} 
            onPress={handleLogout}
          >
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.deleteButton}
            onPress={handleDeleteAccount}
          >
            <Text style={styles.deleteText}>Delete Account</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.version}>Version 1.0.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#fff',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 20,
    marginBottom: 16,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  userInfo: {
    marginLeft: 16,
  },
  userName: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
  },
  userEmail: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  menuSection: {
    backgroundColor: '#fff',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#999',
    paddingHorizontal: 16,
    paddingVertical: 12,
    textTransform: 'uppercase',
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  menuTitle: {
    fontSize: 16,
    color: '#333',
  },
  menuSubtitle: {
    fontSize: 14,
    color: '#999',
    marginTop: 2,
  },
  menuRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuValue: {
    fontSize: 14,
    color: '#999',
    marginRight: 4,
  },
  menuArrow: {
    fontSize: 20,
    color: '#ccc',
  },
  logoutSection: {
    padding: 16,
  },
  logoutButton: {
    backgroundColor: '#fff',
    height: 56,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  logoutText: {
    fontSize: 16,
    color: '#FF4444',
    fontWeight: '600',
  },
  deleteButton: {
    backgroundColor: 'transparent',
    height: 56,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  deleteText: {
    fontSize: 16,
    color: '#999',
  },
  version: {
    textAlign: 'center',
    fontSize: 12,
    color: '#ccc',
    marginBottom: 16,
  },
});
