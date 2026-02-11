import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { authStorage, userStorage } from '../services/storage';

export default function SplashScreen() {
  const navigation = useNavigation();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = await authStorage.getToken();
        const user = await userStorage.getUser();

        setTimeout(() => {
          if (token && user) {
            navigation.replace('Main');
          } else {
            navigation.replace('Auth');
          }
        }, 2000);
      } catch (error) {
        navigation.replace('Auth');
      }
    };

    checkAuth();
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>ShopNow</Text>
      <Text style={styles.subtitle}>Your One-Stop Shop</Text>
      <ActivityIndicator size="large" color="#007AFF" style={styles.loader} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 40,
  },
  loader: {
    marginTop: 20,
  },
});
