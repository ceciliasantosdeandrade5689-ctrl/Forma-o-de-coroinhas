import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { COLORS } from '../config/colors';
import { Module } from '../types';

interface LessonScreenProps {
  module: Module;
  onCompleteModule: () => void;
  onGoToQuiz: () => void;
  loading?: boolean;
  isCompleted?: boolean;
}

export const LessonScreen: React.FC<LessonScreenProps> = ({
  module,
  onCompleteModule,
  onGoToQuiz,
  loading = false,
  isCompleted = false,
}) => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.moduleNumber}>Módulo {module.order}</Text>
        <Text style={styles.title}>{module.title}</Text>
      </View>

      <View style={styles.objectiveCard}>
        <Text style={styles.objectiveLabel}>📌 Objetivo da Aula</Text>
        <Text style={styles.objectiveText}>{module.objective}</Text>
      </View>

      {module.videoURL && (
        <View style={styles.videoContainer}>
          <View style={styles.videoPlaceholder}>
            <Text style={styles.videoIcon}>▶️</Text>
            <Text style={styles.videoText}>Vídeo da Aula</Text>
          </View>
        </View>
      )}

      <View style={styles.contentContainer}>
        <Text style={styles.contentTitle}>📖 Conteúdo</Text>
        <Text style={styles.contentText}>
          {module.content ||
            'Conteúdo completo da aula com todos os detalhes sobre ' +
              module.title}
        </Text>
      </View>

      {module.images && module.images.length > 0 && (
        <View style={styles.imagesContainer}>
          <Text style={styles.imagesTitle}>🖼️ Ilustrações</Text>
          <View style={styles.imageGrid}>
            {module.images.map((_, index) => (
              <View key={index} style={styles.imagePlaceholder}>
                <Text style={styles.imagePlaceholderIcon}>📷</Text>
              </View>
            ))}
          </View>
        </View>
      )}

      <View style={styles.actionsContainer}>
        {module.pdfURL && (
          <TouchableOpacity style={styles.pdfButton} disabled={loading}>
            <Text style={styles.pdfButtonIcon}>📥</Text>
            <Text style={styles.pdfButtonText}>Download PDF</Text>
          </TouchableOpacity>
        )}

        {!isCompleted && (
          <TouchableOpacity
            style={[styles.completeButton, loading && styles.buttonDisabled]}
            onPress={onCompleteModule}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color={COLORS.white} />
            ) : (
              <>
                <Text style={styles.completeButtonIcon}>✓</Text>
                <Text style={styles.completeButtonText}>Marcar como Concluído</Text>
              </>
            )}
          </TouchableOpacity>
        )}

        <TouchableOpacity
          style={[styles.quizButton, loading && styles.buttonDisabled]}
          onPress={onGoToQuiz}
          disabled={loading}
        >
          <Text style={styles.quizButtonIcon}>❓</Text>
          <Text style={styles.quizButtonText}>Fazer Quiz (10 questões)</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  header: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 20,
    paddingVertical: 20,
    paddingTop: 30,
  },
  moduleNumber: {
    fontSize: 12,
    color: COLORS.secondary,
    fontWeight: '600',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.white,
    marginTop: 8,
  },
  objectiveCard: {
    backgroundColor: COLORS.lightGray,
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 12,
    padding: 15,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.secondary,
  },
  objectiveLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.darkGray,
    marginBottom: 8,
  },
  objectiveText: {
    fontSize: 13,
    color: COLORS.mediumGray,
    lineHeight: 20,
  },
  videoContainer: {
    marginHorizontal: 20,
    marginTop: 20,
  },
  videoPlaceholder: {
    backgroundColor: COLORS.darkGray,
    borderRadius: 12,
    height: 180,
    justifyContent: 'center',
    alignItems: 'center',
  },
  videoIcon: {
    fontSize: 50,
    marginBottom: 10,
  },
  videoText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '600',
  },
  contentContainer: {
    marginHorizontal: 20,
    marginTop: 20,
  },
  contentTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.darkGray,
    marginBottom: 10,
  },
  contentText: {
    fontSize: 14,
    color: COLORS.mediumGray,
    lineHeight: 22,
    textAlign: 'justify',
  },
  imagesContainer: {
    marginHorizontal: 20,
    marginTop: 20,
  },
  imagesTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.darkGray,
    marginBottom: 10,
  },
  imageGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  imagePlaceholder: {
    width: '48%',
    height: 120,
    backgroundColor: COLORS.lightGray,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  imagePlaceholderIcon: {
    fontSize: 40,
  },
  actionsContainer: {
    marginHorizontal: 20,
    marginTop: 20,
    marginBottom: 30,
  },
  pdfButton: {
    backgroundColor: COLORS.info,
    borderRadius: 10,
    paddingVertical: 12,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  pdfButtonIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  pdfButtonText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '600',
  },
  completeButton: {
    backgroundColor: COLORS.success,
    borderRadius: 10,
    paddingVertical: 12,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  completeButtonIcon: {
    fontSize: 20,
    marginRight: 8,
    color: COLORS.white,
  },
  completeButtonText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '600',
  },
  quizButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 10,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  quizButtonIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  quizButtonText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '600',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
});
