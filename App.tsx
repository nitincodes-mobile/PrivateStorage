import React, { useState } from 'react';
import { Text, Button, StyleSheet, ScrollView, Alert } from 'react-native';
import { generateToken, SecureStore } from './src/utils/secureStorage';
import ApiKeyService from './src/services/ApiKeyService';

export default function App() {
  const [accessToken, setAccessToken] = useState('');
  const [refreshToken, setRefreshToken] = useState('');
  const [status, setStatus] = useState('Ready');
  const [biometricType, setBiometricType] = useState<string | null>(null);

  // Generate tokens
  const handleGenerate = () => {
    setAccessToken(generateToken());
    setRefreshToken(generateToken());
    setStatus('Tokens generated successfully');
  };

  // Save tokens
  const handleSave = async () => {
    try {
      await SecureStore.saveTokens({
        accessToken,
        refreshToken,
      });

      setStatus('Tokens saved securely');
      Alert.alert('Success', 'Tokens saved in Keychain / Keystore');
    } catch (error) {
      setStatus('Save failed');
      console.log(error);
    }
  };

  // Retrieve tokens
  const handleRetrieve = async () => {
    try {
      const tokens = await SecureStore.getTokens();

      if (tokens) {
        setAccessToken(tokens.accessToken);
        setRefreshToken(tokens.refreshToken);
        setStatus('Tokens retrieved successfully');
      } else {
        setStatus('No stored tokens found');
      }
    } catch (error) {
      setStatus('Retrieval failed');
      console.log(error);
    }
  };

  const checkBiometrics = async () => {
    try {
      const type = await SecureStore.CheckBiometrics();

      setBiometricType(type ?? null);

      Alert.alert(
        'Biometric Support',
        type ? `Supported: ${type}` : 'No enrolled biometrics found',
      );
    } catch (error) {
      console.log('Biometric error:', error);
    }
  };

  // Get access token only
  const handleBiometricLogin = async () => {
    try {
      const token = await SecureStore.getAcessToken();

      if (token) {
        setStatus(token);
        Alert.alert('Success', 'Biometric authentication successful!');
      } else {
        Alert.alert('Error', 'No token found');
      }
    } catch (error) {
      console.log('Authentication failed:', error);
      Alert.alert('Authentication failed', 'Please try again.');
    }
  };
  // Clear tokens
  const handleClear = async () => {
    try {
      await SecureStore.clearTokens();

      setAccessToken('');
      setRefreshToken('');
      setStatus('Tokens deleted successfully');
    } catch (error) {
      setStatus('Delete failed');
      console.log(error);
    }
  };

  const handleGetApiKey = () => {
    try {
      const apiKey = ApiKeyService.getApiKey();

      console.log('API key available:', apiKey);
    } catch (error) {
      console.log('Unable to retrieve API key:', error);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Secure Storage Testing</Text>
      <Text style={styles.status}>{status}</Text>
      <Text style={styles.label}>Access Token</Text>
      <Text selectable style={styles.token}>
        {accessToken || 'Not generated'}
      </Text>
      <Text style={styles.label}>Refresh Token</Text>
      <Text selectable style={styles.token}>
        {refreshToken || 'Not generated'}
      </Text>

      <Button title="1. Generate Tokens" onPress={handleGenerate} />
      <Button title="2. Save Tokens" onPress={handleSave} />
      <Button title="3. Retrieve Tokens" onPress={handleRetrieve} />
      <Button title="4. Get Access Token" onPress={handleBiometricLogin} />
      <Button title="5. Clear Tokens" onPress={handleClear} />
      <Button title="6. Check Biometric Support" onPress={checkBiometrics} />
      <Button title="Get API Key" onPress={handleGetApiKey} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 25,
    paddingTop: 70,
    gap: 20,
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  status: {
    color: 'green',
    fontSize: 16,
  },
  label: {
    fontWeight: 'bold',
  },
  token: {
    fontSize: 12,
    color: '#555',
  },
});
