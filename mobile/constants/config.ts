import Constants from 'expo-constants';
import { Platform } from 'react-native';

// Auto-detect computer's local IP address when running on Expo Go/simulator
const getApiUrl = () => {
  if (Platform.OS === 'web') {
    return 'http://localhost:5000/api';
  }
  
  const hostUri = Constants.expoConfig?.hostUri;
  if (hostUri) {
    const ip = hostUri.split(':')[0];
    return `http://${ip}:5000/api`;
  }
  
  // Fallback for emulator and default environments
  return Platform.OS === 'android' ? 'http://10.0.2.2:5000/api' : 'http://localhost:5000/api';
};

export const API_URL = getApiUrl();

// Base url for uploaded static files
export const UPLOADS_URL = API_URL.replace('/api', '/uploads');
