import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEYS = {
  USER: 'formacao_user',
  AUTH_TOKEN: 'formacao_auth_token',
  PROGRESS: 'formacao_progress',
  SETTINGS: 'formacao_settings',
};

class StorageService {
  // User
  async saveUser(user: any) {
    await AsyncStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  }

  async getUser() {
    const user = await AsyncStorage.getItem(STORAGE_KEYS.USER);
    return user ? JSON.parse(user) : null;
  }

  async removeUser() {
    await AsyncStorage.removeItem(STORAGE_KEYS.USER);
  }

  // Auth Token
  async saveAuthToken(token: string) {
    await AsyncStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, token);
  }

  async getAuthToken() {
    return await AsyncStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
  }

  async removeAuthToken() {
    await AsyncStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
  }

  // Progress
  async saveProgress(progress: any) {
    await AsyncStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(progress));
  }

  async getProgress() {
    const progress = await AsyncStorage.getItem(STORAGE_KEYS.PROGRESS);
    return progress ? JSON.parse(progress) : null;
  }

  // Settings
  async saveSettings(settings: any) {
    await AsyncStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  }

  async getSettings() {
    const settings = await AsyncStorage.getItem(STORAGE_KEYS.SETTINGS);
    return settings ? JSON.parse(settings) : {};
  }

  // Clear All
  async clearAll() {
    await AsyncStorage.multiRemove(Object.values(STORAGE_KEYS));
  }
}

export default new StorageService();
