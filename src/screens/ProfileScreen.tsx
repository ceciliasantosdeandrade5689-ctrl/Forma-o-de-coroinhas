import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Switch,
  Alert,
} from 'react-native';
import { COLORS } from '../config/colors';
import { User } from '../types';

interface ProfileScreenProps {
  user: User | null;
  onLogout: () => void;
  onEditProfile: () => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  user,
  onLogout,
  onEditProfile,
}) => {
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);

  const handleLogout = () => {
    Alert.alert(
      'Sair da Conta',
      'Tem certeza que deseja sair?',
      [
        { text: 'Cancelar', onPress: () => {} },
        {
          text: 'Sair',
          onPress: onLogout,
          style: 'destructive',
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Meu Perfil</Text>
      </View>

      <View style={styles.profileCard}>
        <View style={styles.profileImageContainer}>
          <Text style={styles.profileImage}>👤</Text>
        </View>
        <Text style={styles.profileName}>{user?.name || 'Usuário'}</Text>
        <Text style={styles.profileEmail}>{user?.email}</Text>
        
        <TouchableOpacity
          style={styles.editProfileButton}
          onPress={onEditProfile}
        >
          <Text style={styles.editProfileButtonIcon}>✏️</Text>
          <Text style={styles.editProfileButtonText}>Editar Perfil</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.statsCard}>
        <View style={styles.statItem}>
          <Text style={styles.statIcon}>📚</Text>
          <Text style={styles.statLabel}>Progresso</Text>
          <Text style={styles.statValue}>{user?.progress || 0}%</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.statItem}>
          <Text style={styles.statIcon}>✅</Text>
          <Text style={styles.statLabel}>Módulos</Text>
          <Text style={styles.statValue}>{user?.completedModules.length || 0}/17</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>⚙️ Preferências</Text>
        
        <View style={styles.settingItem}>
          <View style={styles.settingContent}>
            <Text style={styles.settingLabel}>Modo Escuro</Text>
            <Text style={styles.settingDescription}>Ativar tema escuro</Text>
          </View>
          <Switch
            value={darkMode}
            onValueChange={setDarkMode}
            trackColor={{ false: '#767577', true: COLORS.secondary }}
            thumbColor={darkMode ? COLORS.primary : '#f4f3f4'}
          />
        </View>

        <View style={styles.settingItem}>
          <View style={styles.settingContent}>
            <Text style={styles.settingLabel}>Notificações</Text>
            <Text style={styles.settingDescription}>Receber lembretes de estudo</Text>
          </View>
          <Switch
            value={notifications}
            onValueChange={setNotifications}
            trackColor={{ false: '#767577', true: COLORS.secondary }}
            thumbColor={notifications ? COLORS.primary : '#f4f3f4'}
          />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📋 Informações</Text>
        
        <TouchableOpacity style={styles.menuItem}>
          <Text style={styles.menuIcon}>❓</Text>
          <View style={styles.menuContent}>
            <Text style={styles.menuLabel}>Sobre o Aplicativo</Text>
            <Text style={styles.menuDescription}>Versão 1.0.0</Text>
          </View>
          <Text style={styles.menuArrow}>›</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <Text style={styles.menuIcon}>📧</Text>
          <View style={styles.menuContent}>
            <Text style={styles.menuLabel}>Contato</Text>
            <Text style={styles.menuDescription}>Enviar mensagem</Text>
          </View>
          <Text style={styles.menuArrow}>›</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <Text style={styles.menuIcon}>📜</Text>
          <View style={styles.menuContent}>
            <Text style={styles.menuLabel}>Termos de Uso</Text>
            <Text style={styles.menuDescription}>Leia nossos termos</Text>
          </View>
          <Text style={styles.menuArrow}>›</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={styles.logoutButton}
        onPress={handleLogout}
      >
        <Text style={styles.logoutButtonIcon}>🚪</Text>
        <Text style={styles.logoutButtonText}>Sair da Conta</Text>
      </TouchableOpacity>

      <Text style={styles.footerText}>Desenvolvido com ❤️ e 🙏</Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.lightGray,
  },
  header: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 20,
    paddingVertical: 20,
    paddingTop: 30,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  profileCard: {
    backgroundColor: COLORS.white,
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 12,
    paddingVertical: 25,
    alignItems: 'center',
    elevation: 3,
  },
  profileImageContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  profileImage: {
    fontSize: 40,
  },
  profileName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.darkGray,
    marginBottom: 5,
  },
  profileEmail: {
    fontSize: 12,
    color: COLORS.mediumGray,
    marginBottom: 15,
  },
  editProfileButton: {
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  editProfileButtonIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  editProfileButtonText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '600',
  },
  statsCard: {
    backgroundColor: COLORS.white,
    marginHorizontal: 20,
    marginTop: 15,
    borderRadius: 12,
    flexDirection: 'row',
    paddingVertical: 20,
    elevation: 2,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  divider: {
    width: 1,
    backgroundColor: COLORS.borderGray,
  },
  statIcon: {
    fontSize: 28,
    marginBottom: 8,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.mediumGray,
    marginBottom: 4,
  },
  statValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  section: {
    marginTop: 20,
    marginHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.mediumGray,
    marginBottom: 10,
  },
  settingItem: {
    backgroundColor: COLORS.white,
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 15,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 1,
  },
  settingContent: {
    flex: 1,
  },
  settingLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.darkGray,
    marginBottom: 4,
  },
  settingDescription: {
    fontSize: 12,
    color: COLORS.mediumGray,
  },
  menuItem: {
    backgroundColor: COLORS.white,
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 1,
  },
  menuIcon: {
    fontSize: 20,
    marginRight: 15,
  },
  menuContent: {
    flex: 1,
  },
  menuLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.darkGray,
    marginBottom: 2,
  },
  menuDescription: {
    fontSize: 12,
    color: COLORS.mediumGray,
  },
  menuArrow: {
    fontSize: 20,
    color: COLORS.primary,
  },
  logoutButton: {
    backgroundColor: COLORS.error,
    marginHorizontal: 20,
    marginTop: 20,
    marginBottom: 30,
    borderRadius: 10,
    paddingVertical: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoutButtonIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  logoutButtonText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: '600',
  },
  footerText: {
    fontSize: 12,
    color: COLORS.mediumGray,
    textAlign: 'center',
    marginBottom: 20,
  },
});
