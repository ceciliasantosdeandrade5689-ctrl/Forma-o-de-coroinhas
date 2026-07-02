import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Share,
} from 'react-native';
import { COLORS } from '../config/colors';
import { Certificate } from '../types';

interface CertificateScreenProps {
  certificate?: Certificate;
  onDownload?: () => void;
  onShare?: () => void;
  onBack: () => void;
}

export const CertificateScreen: React.FC<CertificateScreenProps> = ({
  certificate,
  onDownload,
  onShare,
  onBack,
}) => {
  const handleShare = async () => {
    try {
      await Share.share({
        message: `Eu completei a Formação de Coroinhas! 🙏 Certificado número: ${certificate?.certificateNumber}`,
        title: 'Certificado de Conclusão',
      });
    } catch (error) {
      console.error('Erro ao compartilhar:', error);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack}>
          <Text style={styles.backButton}>← Voltar</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Certificado Digital</Text>
      </View>

      {certificate ? (
        <>
          <View style={styles.certificateCard}>
            <View style={styles.certificateHeader}>
              <Text style={styles.certificateIcon}>🏆</Text>
              <Text style={styles.certificateTitle}>Certificado de Conclusão</Text>
            </View>

            <View style={styles.certificateBorder}>
              <View style={styles.certificateContent}>
                <Text style={styles.certificateLabel}>Certificamos que</Text>
                <Text style={styles.certificateName}>{certificate.userName}</Text>
                <Text style={styles.certificateLabel}>
                  Completou com sucesso a
                </Text>
                <Text style={styles.certificateProgram}>
                  Formação de Coroinhas
                </Text>
                <Text style={styles.certificateLabel}>Data de Conclusão:</Text>
                <Text style={styles.certificateDate}>
                  {new Date(certificate.completedAt).toLocaleDateString('pt-BR')}
                </Text>
                <Text style={styles.certificateLabel}>Número do Certificado:</Text>
                <Text style={styles.certificateNumber}>
                  {certificate.certificateNumber}
                </Text>
              </View>
            </View>

            <View style={styles.certificateFooter}>
              <Text style={styles.footerText}>
                "Bem-aventurado aquele que persevera, porque será coroado." 🙏
              </Text>
            </View>
          </View>

          <View style={styles.actionsContainer}>
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={onDownload || (() => {})}
            >
              <Text style={styles.primaryButtonIcon}>📥</Text>
              <Text style={styles.primaryButtonText}>Baixar Certificado</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={handleShare}
            >
              <Text style={styles.secondaryButtonIcon}>📤</Text>
              <Text style={styles.secondaryButtonText}>Compartilhar</Text>
            </TouchableOpacity>
          </View>
        </>
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>📋</Text>
          <Text style={styles.emptyTitle}>Nenhum Certificado Ainda</Text>
          <Text style={styles.emptyMessage}>
            Complete toda a formação para receber seu certificado digital!
          </Text>
        </View>
      )}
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
    paddingVertical: 15,
    paddingTop: 30,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '600',
    marginRight: 15,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.white,
    flex: 1,
  },
  certificateCard: {
    marginHorizontal: 20,
    marginTop: 20,
    marginBottom: 30,
    backgroundColor: COLORS.white,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 5,
  },
  certificateHeader: {
    backgroundColor: COLORS.primary,
    paddingVertical: 20,
    alignItems: 'center',
  },
  certificateIcon: {
    fontSize: 50,
    marginBottom: 10,
  },
  certificateTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  certificateBorder: {
    paddingHorizontal: 20,
    paddingVertical: 30,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.secondary,
    borderRightWidth: 4,
    borderRightColor: COLORS.secondary,
  },
  certificateContent: {
    alignItems: 'center',
  },
  certificateLabel: {
    fontSize: 12,
    color: COLORS.mediumGray,
    marginTop: 15,
    fontStyle: 'italic',
  },
  certificateName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginTop: 10,
    textAlign: 'center',
  },
  certificateProgram: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.accent,
    marginTop: 10,
    textAlign: 'center',
  },
  certificateDate: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.darkGray,
    marginTop: 5,
  },
  certificateNumber: {
    fontSize: 12,
    color: COLORS.mediumGray,
    marginTop: 5,
    fontFamily: 'monospace',
  },
  certificateFooter: {
    backgroundColor: COLORS.lightGray,
    paddingVertical: 15,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: COLORS.mediumGray,
    fontStyle: 'italic',
    textAlign: 'center',
  },
  actionsContainer: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  primaryButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 10,
    paddingVertical: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  primaryButtonIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  primaryButtonText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: '600',
  },
  secondaryButton: {
    backgroundColor: COLORS.secondary,
    borderRadius: 10,
    paddingVertical: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  secondaryButtonIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  secondaryButtonText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: '600',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
    marginTop: 60,
  },
  emptyIcon: {
    fontSize: 60,
    marginBottom: 15,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.darkGray,
    marginBottom: 10,
    textAlign: 'center',
  },
  emptyMessage: {
    fontSize: 14,
    color: COLORS.mediumGray,
    textAlign: 'center',
    lineHeight: 20,
  },
});
