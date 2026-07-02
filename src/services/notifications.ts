import * as Notifications from 'expo-notifications';

class NotificationService {
  async requestPermissions() {
    const { status } = await Notifications.requestPermissionsAsync();
    return status === 'granted';
  }

  async scheduleNotification(title: string, body: string, delay: number = 3600000) {
    await Notifications.scheduleNotificationAsync({
      content: {
        title,
        body,
        sound: 'default',
      },
      trigger: {
        seconds: delay / 1000,
      },
    });
  }

  async scheduleDailyReminder() {
    await this.scheduleNotification(
      '🙏 Formação de Coroinhas',
      'Que tal continuar seus estudos hoje?',
      86400000 // 24 horas
    );
  }

  async sendNotification(title: string, body: string) {
    await Notifications.scheduleNotificationAsync({
      content: {
        title,
        body,
      },
      trigger: null,
    });
  }
}

export default new NotificationService();
