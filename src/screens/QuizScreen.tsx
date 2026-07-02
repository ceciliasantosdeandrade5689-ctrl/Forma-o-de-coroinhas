import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { COLORS } from '../config/colors';
import { Question } from '../types';

const SAMPLE_QUESTIONS: Question[] = [
  {
    id: '1',
    text: 'Qual é o principal objetivo de um coroinha?',
    options: ['Ajudar nas Missas', 'Pregar serões', 'Tocar sinos', 'Limpar a igreja'],
    correctAnswer: 0,
    explanation: 'O coroinha tem o importante papel de assistir o sacerdote nas celebrações litúrgicas.',
  },
  {
    id: '2',
    text: 'Qual veste litúrgica é usada como base?',
    options: ['Casula', 'Alva', 'Estola', 'Cinturão'],
    correctAnswer: 1,
    explanation: 'A alva é a veste branca base usada por coroinhas e sacerdotes.',
  },
  {
    id: '3',
    text: 'Em qual momento ocorre a consagração?',
    options: ['Ritos Iniciais', 'Liturgia da Palavra', 'Liturgia Eucarística', 'Ritos Finais'],
    correctAnswer: 2,
    explanation: 'A consagração é o ponto central da Liturgia Eucarística.',
  },
  {
    id: '4',
    text: 'Quantos graus tem o sacramento da ordem?',
    options: ['Dois', 'Três', 'Quatro', 'Cinco'],
    correctAnswer: 1,
    explanation: 'O sacramento da ordem tem três graus: diaconato, presbiterado e episcopado.',
  },
  {
    id: '5',
    text: 'Qual é o tempo litúrgico mais importante?',
    options: ['Advento', 'Natal', 'Quaresma', 'Páscoa'],
    correctAnswer: 3,
    explanation: 'A Páscoa é o tempo litúrgico mais central, celebrando a ressurreição de Cristo.',
  },
  {
    id: '6',
    text: 'O que é o turíbulo?',
    options: ['Uma vela', 'Um incensário', 'Uma cruz', 'Um sino'],
    correctAnswer: 1,
    explanation: 'O turíbulo é um incensário usado para queimar incenso nas celebrações.',
  },
  {
    id: '7',
    text: 'Qual é a duração aproximada de uma formação?',
    options: ['30 horas', '60 horas', '120 horas', '200 horas'],
    correctAnswer: 2,
    explanation: 'Esta formação completa tem aproximadamente 120 horas de estudo.',
  },
  {
    id: '8',
    text: 'Quantos módulos tem esta formação?',
    options: ['10', '15', '17', '20'],
    correctAnswer: 2,
    explanation: 'A formação contém 17 módulos completos.',
  },
  {
    id: '9',
    text: 'Qual percentual é necessário para passar?',
    options: ['50%', '60%', '70%', '80%'],
    correctAnswer: 2,
    explanation: 'É necessário acertar 70% das questões para passar em cada módulo.',
  },
  {
    id: '10',
    text: 'O que recebe após completar toda a formação?',
    options: ['Um diploma', 'Um certificado digital', 'Uma medalha', 'Uma bolsa'],
    correctAnswer: 1,
    explanation: 'Você receberá um certificado digital automático após completar toda a formação.',
  },
];

interface QuizScreenProps {
  moduleId: string;
  onComplete: (score: number) => void;
  onCancel: () => void;
  loading?: boolean;
}

export const QuizScreen: React.FC<QuizScreenProps> = ({
  moduleId,
  onComplete,
  onCancel,
  loading = false,
}) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [showResult, setShowResult] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const currentQuestion = SAMPLE_QUESTIONS[currentQuestionIndex];
  const answeredCount = Object.keys(selectedAnswers).length;

  const handleSelectAnswer = (index: number) => {
    if (!showResult) {
      setSelectedAnswers({
        ...selectedAnswers,
        [currentQuestion.id]: index,
      });
    }
  };

  const handleNext = () => {
    if (currentQuestionIndex < SAMPLE_QUESTIONS.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setShowResult(false);
    }
  };

  const handleSubmit = () => {
    const correctCount = SAMPLE_QUESTIONS.filter(
      q => selectedAnswers[q.id] === q.correctAnswer
    ).length;
    const score = (correctCount / SAMPLE_QUESTIONS.length) * 100;
    setQuizCompleted(true);
    onComplete(score);
  };

  const handleShowResult = () => {
    setShowResult(true);
  };

  if (quizCompleted) {
    const correctCount = SAMPLE_QUESTIONS.filter(
      q => selectedAnswers[q.id] === q.correctAnswer
    ).length;
    const score = (correctCount / SAMPLE_QUESTIONS.length) * 100;
    const passed = score >= 70;

    return (
      <View style={styles.container}>
        <ScrollView contentContainerStyle={styles.resultContainer}>
          <View style={[styles.resultCard, passed ? styles.resultPassed : styles.resultFailed]}>
            <Text style={styles.resultIcon}>{passed ? '🎉' : '😢'}</Text>
            <Text style={styles.resultTitle}>
              {passed ? 'Parabéns!' : 'Tente Novamente'}
            </Text>
            <Text style={styles.resultScore}>{score.toFixed(1)}%</Text>
            <Text style={styles.resultMessage}>
              {passed
                ? `Você acertou ${correctCount} de ${SAMPLE_QUESTIONS.length} questões`
                : `Você acertou ${correctCount} de ${SAMPLE_QUESTIONS.length} questões. Mínimo necessário: 70%`}
            </Text>
          </View>

          <TouchableOpacity
            style={[styles.primaryButton, loading && styles.buttonDisabled]}
            onPress={onCancel}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color={COLORS.white} />
            ) : (
              <Text style={styles.primaryButtonText}>
                {passed ? 'Continuar' : 'Fazer Quiz Novamente'}
              </Text>
            )}
          </TouchableOpacity>
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Quiz - Módulo {moduleId}</Text>
        <Text style={styles.progressText}>
          Questão {currentQuestionIndex + 1}/{SAMPLE_QUESTIONS.length}
        </Text>
      </View>

      <View style={styles.progressBar}>
        <View
          style={[
            styles.progressFill,
            { width: `${((currentQuestionIndex + 1) / SAMPLE_QUESTIONS.length) * 100}%` },
          ]}
        />
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        <Text style={styles.questionText}>{currentQuestion.text}</Text>

        <View style={styles.optionsContainer}>
          {currentQuestion.options.map((option, index) => {
            const isSelected = selectedAnswers[currentQuestion.id] === index;
            const isCorrect = index === currentQuestion.correctAnswer;
            const shouldHighlight = showResult && isSelected;

            return (
              <TouchableOpacity
                key={index}
                style={[
                  styles.option,
                  isSelected && styles.optionSelected,
                  shouldHighlight && (isCorrect ? styles.optionCorrect : styles.optionIncorrect),
                ]}
                onPress={() => handleSelectAnswer(index)}
                disabled={showResult}
              >
                <View
                  style={[
                    styles.optionRadio,
                    isSelected && styles.optionRadioSelected,
                  ]}
                >
                  {isSelected && <View style={styles.optionRadioFill} />}
                </View>
                <Text style={[styles.optionText, isSelected && styles.optionTextSelected]}>
                  {option}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {showResult && (
          <View style={styles.explanationCard}>
            <Text style={styles.explanationTitle}>Explicação:</Text>
            <Text style={styles.explanationText}>
              {currentQuestion.explanation}
            </Text>
          </View>
        )}
      </ScrollView>

      <View style={styles.footer}>
        {!showResult && (
          <TouchableOpacity
            style={[styles.secondaryButton, !selectedAnswers[currentQuestion.id] && styles.buttonDisabled]}
            onPress={handleShowResult}
            disabled={!selectedAnswers[currentQuestion.id]}
          >
            <Text style={styles.secondaryButtonText}>Ver Resultado</Text>
          </TouchableOpacity>
        )}

        {showResult && currentQuestionIndex < SAMPLE_QUESTIONS.length - 1 && (
          <TouchableOpacity style={styles.primaryButton} onPress={handleNext}>
            <Text style={styles.primaryButtonText}>Próxima Questão</Text>
          </TouchableOpacity>
        )}

        {showResult && currentQuestionIndex === SAMPLE_QUESTIONS.length - 1 && (
          <TouchableOpacity
            style={[styles.primaryButton, loading && styles.buttonDisabled]}
            onPress={handleSubmit}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color={COLORS.white} />
            ) : (
              <Text style={styles.primaryButtonText}>Finalizar Quiz</Text>
            )}
          </TouchableOpacity>
        )}
      </View>
    </View>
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
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  progressText: {
    fontSize: 12,
    color: COLORS.secondary,
    marginTop: 8,
  },
  progressBar: {
    height: 4,
    backgroundColor: COLORS.lightGray,
  },
  progressFill: {
    height: '100%',
    backgroundColor: COLORS.secondary,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  questionText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.darkGray,
    marginBottom: 20,
    lineHeight: 26,
  },
  optionsContainer: {
    marginBottom: 20,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.lightGray,
    borderRadius: 10,
    padding: 15,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  optionSelected: {
    borderColor: COLORS.primary,
    backgroundColor: '#FFF5F7',
  },
  optionCorrect: {
    borderColor: COLORS.success,
    backgroundColor: '#F1F8F4',
  },
  optionIncorrect: {
    borderColor: COLORS.error,
    backgroundColor: '#FEF1F1',
  },
  optionRadio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: COLORS.primary,
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  optionRadioSelected: {
    borderColor: COLORS.primary,
  },
  optionRadioFill: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: COLORS.primary,
  },
  optionText: {
    fontSize: 14,
    color: COLORS.mediumGray,
    flex: 1,
  },
  optionTextSelected: {
    color: COLORS.darkGray,
    fontWeight: '600',
  },
  explanationCard: {
    backgroundColor: COLORS.info + '15',
    borderLeftWidth: 4,
    borderLeftColor: COLORS.info,
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
  },
  explanationTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: COLORS.info,
    marginBottom: 8,
  },
  explanationText: {
    fontSize: 12,
    color: COLORS.mediumGray,
    lineHeight: 18,
  },
  footer: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderGray,
  },
  primaryButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: '600',
  },
  secondaryButton: {
    borderWidth: 2,
    borderColor: COLORS.primary,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: COLORS.primary,
    fontSize: 15,
    fontWeight: '600',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  resultContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  resultCard: {
    borderRadius: 15,
    padding: 30,
    alignItems: 'center',
    marginBottom: 30,
  },
  resultPassed: {
    backgroundColor: COLORS.success + '15',
    borderWidth: 2,
    borderColor: COLORS.success,
  },
  resultFailed: {
    backgroundColor: COLORS.error + '15',
    borderWidth: 2,
    borderColor: COLORS.error,
  },
  resultIcon: {
    fontSize: 60,
    marginBottom: 15,
  },
  resultTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.darkGray,
    marginBottom: 10,
  },
  resultScore: {
    fontSize: 48,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: 15,
  },
  resultMessage: {
    fontSize: 14,
    color: COLORS.mediumGray,
    textAlign: 'center',
    lineHeight: 20,
  },
});
