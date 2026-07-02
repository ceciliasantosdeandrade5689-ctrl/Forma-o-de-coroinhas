import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
} from 'react-native';
import { COLORS } from '../config/colors';

interface HomeScreenProps {
  userName: string;
  progress: number;
  onNavigateToModules: () => void;
  onNavigateToProfile: () => void;
  onNavigateToCertificate: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  userName,
  progress,
  onNavigateToModules,
  onNavigateToProfile,
  onNavigateToCertificate,
}) => {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Text style={styles.greeting}>Bem-vindo,</Text>
          <Text style={styles.userName}>{userName}! 🙏</Text>
        </View>
        <TouchableOpacity onPress={onNavigateToProfile}>
          <View style={styles.profileIcon}>
            <Text style={styles.profileIconText}>👤</Text>
          </View>
        </TouchableOpacity>
      </View>

      <View style={styles.progressCard}>
        <View style={styles.progressHeader}>
          <Text style={styles.progressTitle}>Seu Progresso</Text>
          <Text style={styles.progressPercent}>{progress}%</Text>
        </View>
        <View style={styles.progressBar}>
          <View
            style={[
              styles.progressFill,
              { width: `${progress}%` },
            ]}
          />
        </View>
        <Text style={styles.progressText}>
          {progress === 100
            ? '🎓 Parabéns! Formação concluída!'
            : 'Continue seus estudos para receber o certificado'}
        </Text>
      </View>

      <View style={styles.motivationalCard}>
        <Text style={styles.motivationalIcon}>✨</Text>
        <Text style={styles.motivationalTitle}>Você está progredindo!</Text>
        <Text style={styles.motivationalText}>
          "O serviço ao altar é um privilégio e uma honra. Continue com dedicação!"
        </Text>
      </View>

      <View style={styles.quickActionsTitle}>
        <Text style={styles.quickActionsText}>Ações Rápidas</Text>
      </View>

      <TouchableOpacity
        style={styles.actionCard}
        onPress={onNavigateToModules}
      >
        <View style={styles.actionIconContainer}>
          <Text style={styles.actionIcon}>📚</Text>
        </View>
        <View style={styles.actionContent}>
          <Text style={styles.actionTitle}>Continuar Estudando</Text>
          <Text style={styles.actionSubtitle}>Próxima aula te aguarda</Text>
        </View>
        <Text style={styles.actionArrow}>→</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.actionCard}
        onPress={onNavigateToCertificate}
      >
        <View style={styles.actionIconContainer}>
          <Text style={styles.actionIcon}>📜</Text>
        </View>
        <View style={styles.actionContent}>
          <Text style={styles.actionTitle}>Meus Certificados</Text>
          <Text style={styles.actionSubtitle}>Visualize suas conquistas</Text>
        </View>
        <Text style={styles.actionArrow}>→</Text>
      </TouchableOpacity>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statIcon}>📖</Text>
          <Text style={styles.statNumber}>17</Text>
          <Text style={styles.statLabel}>Módulos</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statIcon}>⏱️</Text>
          <Text style={styles.statNumber}>120h</Text>
          <Text style={styles.statLabel}>Estimado</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statIcon}>🎯</Text>
          <Text style={styles.statNumber}>70%</Text>
          <Text style={styles.statLabel}>Para Passar</Text>
        </View>
      </View>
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
    paddingTop: 30,
    paddingBottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerContent: {
    flex: 1,
  },
  greeting: {
    fontSize: 16,
    color: COLORS.secondary,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  profileIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileIconText: {
    fontSize: 28,
  },
  progressCard: {
    backgroundColor: COLORS.white,
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 12,
    padding: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  progressTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.darkGray,
  },
  progressPercent: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 10,
  },
  progressFill: {
    height: '100%',
    backgroundColor: COLORS.secondary,
  },
  progressText: {
    fontSize: 12,
    color: '#999',
  },
  motivationalCard: {
    backgroundColor: COLORS.accent,
    marginHorizontal: 20,
    marginTop: 15,
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
  },
  motivationalIcon: {
    fontSize: 40,
    marginBottom: 10,
  },
  motivationalTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.white,
    marginBottom: 8,
  },
  motivationalText: {
    fontSize: 13,
    color: COLORS.white,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  quickActionsTitle: {
    paddingHorizontal: 20,
    marginTop: 25,
    marginBottom: 15,
  },
  quickActionsText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.darkGray,
  },
  actionCard: {
    backgroundColor: COLORS.white,
    marginHorizontal: 20,
    marginBottom: 12,
    borderRadius: 12,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  actionIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 10,
    backgroundColor: COLORS.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionIcon: {
    fontSize: 28,
  },
  actionContent: {
    flex: 1,
    marginLeft: 15,
  },
  actionTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.darkGray,
  },
  actionSubtitle: {
    fontSize: 12,
    color: '#999',
    marginTop: 3,
  },
  actionArrow: {
    fontSize: 18,
    color: COLORS.primary,
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginVertical: 20,
    marginBottom: 30,
  },
  statCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 10,
    padding: 15,
    marginHorizontal: 5,
    alignItems: 'center',
    elevation: 2,
  },
  statIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  statNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  statLabel: {
    fontSize: 11,
    color: '#999',
    marginTop: 4,
    textAlign: 'center',
  },
});
