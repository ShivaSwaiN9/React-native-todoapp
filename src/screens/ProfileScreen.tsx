import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Card, Text, Button, Divider } from 'react-native-paper';
import { useAuth } from '../context/AuthContext';

const ProfileScreen = () => {
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  if (!user) {
    return null;
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Card style={styles.card}>
          <Card.Content>
            <Text variant="headlineSmall" style={styles.title}>
              Profile
            </Text>
            <Divider style={styles.divider} />
            
            <View style={styles.infoRow}>
              <Text variant="labelLarge" style={styles.label}>
                Name:
              </Text>
              <Text variant="bodyLarge" style={styles.value}>
                {user.name}
              </Text>
            </View>

            <View style={styles.infoRow}>
              <Text variant="labelLarge" style={styles.label}>
                Email:
              </Text>
              <Text variant="bodyLarge" style={styles.value}>
                {user.email}
              </Text>
            </View>

            <View style={styles.infoRow}>
              <Text variant="labelLarge" style={styles.label}>
                User ID:
              </Text>
              <Text variant="bodyMedium" style={styles.value}>
                {user.id}
              </Text>
            </View>
          </Card.Content>
        </Card>

        <Button
          mode="contained"
          onPress={handleLogout}
          style={styles.logoutButton}
          buttonColor="#d32f2f"
          textColor="#FFFFFF"
        >
          Logout
        </Button>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    padding: 20,
  },
  card: {
    elevation: 4,
    marginBottom: 20,
  },
  title: {
    marginBottom: 16,
    fontWeight: 'bold',
    color: '#6200ee',
  },
  divider: {
    marginBottom: 20,
  },
  infoRow: {
    marginBottom: 20,
  },
  label: {
    marginBottom: 4,
    color: '#666',
  },
  value: {
    color: '#FFFFFF',
  },
  logoutButton: {
    marginTop: 20,
    paddingVertical: 4,
  },
});

export default ProfileScreen;

