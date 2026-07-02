import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
} from 'react-native';
import { COLORS } from '../config/colors';
import { Module } from '../types';

const MODULES_DATA: Module[] = [
  {
    id: '1',
    title: 'Coroinha e o Chamado ao Serviço do Altar',
    description: 'Compreenda o chamado divino',
    cover: '',
    objective: 'Entender a vocação de coroinha',
    content: '',
    order: 1,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '2',
    title: 'Obediência e Responsabilidade do Coroinha',
    description: 'Valores fundamentais',
    cover: '',
    objective: 'Desenvolver virtudes cristãs',
    content: '',
    order: 2,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '3',
    title: 'Vocação e Missão: O Serviço na Liturgia',
    description: 'Sua missão no altar',
    cover: '',
    objective: 'Conhecer a missão litúrgica',
    content: '',
    order: 3,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '4',
    title: 'Graus de Ordem',
    description: 'Hierarquia eclesiástica',
    cover: '',
    objective: 'Conhecer os graus da Igreja',
    content: '',
    order: 4,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '5',
    title: 'Vestes Litúrgicas',
    description: 'Significado das vestiduras',
    cover: '',
    objective: 'Compreender as vestes',
    content: '',
    order: 5,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '6',
    title: 'Tempos Litúrgicos',
    description: 'Calendário da Igreja',
    cover: '',
    objective: 'Conhecer os tempos litúrgicos',
    content: '',
    order: 6,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '7',
    title: 'Objetos Litúrgicos',
    description: 'Identificar e usar corretamente',
    cover: '',
    objective: 'Conhecer os objetos do altar',
    content: '',
    order: 7,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '8',
    title: 'A Missa',
    description: 'Estrutura completa da Missa',
    cover: '',
    objective: 'Entender a estrutura da Missa',
    content: '',
    order: 8,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '9',
    title: 'Procissão de Entrada',
    description: 'Protocolo da procissão',
    cover: '',
    objective: 'Dominar a procissão',
    content: '',
    order: 9,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '10',
    title: 'Ritos Iniciais: O Ingresso na Celebração',
    description: 'Ritos de abertura',
    cover: '',
    objective: 'Conhecer os ritos iniciais',
    content: '',
    order: 10,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '11',
    title: 'Liturgia da Palavra e Liturgia Eucarística',
    description: 'Partes principais da Missa',
    cover: '',
    objective: 'Participar ativamente',
    content: '',
    order: 11,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '12',
    title: 'Apresentação dos Dons: O Ofertório',
    description: 'Oferenda dos dons',
    cover: '',
    objective: 'Executar corretamente o ofertório',
    content: '',
    order: 12,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '13',
    title: 'Ritos da Comunhão e Ritos Finais',
    description: 'Encerramento da Missa',
    cover: '',
    objective: 'Assistir adequadamente',
    content: '',
    order: 13,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '14',
    title: 'Livros Litúrgicos: O Missal',
    description: 'Usar os livros litúrgicos',
    cover: '',
    objective: 'Conhecer os livros',
    content: '',
    order: 14,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '15',
    title: 'Turíbulo e Naveta nas Celebrações Litúrgicas',
    description: 'Uso do incenso',
    cover: '',
    objective: 'Dominar o turíbulo',
    content: '',
    order: 15,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '16',
    title: 'Considerações Finais',
    description: 'Revisão e consolidação',
    cover: '',
    objective: 'Consolidar aprendizados',
    content: '',
    order: 16,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '17',
    title: 'Oração de Sabedoria de São Tomás de Aquino',
    description: 'Encerramento com oração',
    cover: '',
    objective: 'Reflexão final',
    content: '',
    order: 17,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

interface ModulesListScreenProps {
  onModulePress: (module: Module) => void;
  loading?: boolean;
}

export const ModulesListScreen: React.FC<ModulesListScreenProps> = ({
  onModulePress,
  loading = false,
}) => {
  const [searchText, setSearchText] = React.useState('');
  const [modules, setModules] = React.useState(MODULES_DATA);
  const [completedModules] = React.useState<string[]>([]);

  const handleSearch = (text: string) => {
    setSearchText(text);
    const filtered = MODULES_DATA.filter(m =>
      m.title.toLowerCase().includes(text.toLowerCase())
    );
    setModules(filtered);
  };

  const renderModule = ({ item }: { item: Module }) => {
    const isCompleted = completedModules.includes(item.id);
    const isLocked = item.order > 1 && !completedModules.includes(String(item.order - 1));

    return (
      <TouchableOpacity
        style={[styles.moduleCard, isLocked && styles.moduleCardLocked]}
        onPress={() => !isLocked && onModulePress(item)}
        disabled={isLocked}
      >
        <View style={[styles.moduleNumber, isCompleted && styles.moduleNumberCompleted]}>
          <Text style={styles.moduleNumberText}>
            {isCompleted ? '✓' : item.order}
          </Text>
        </View>
        <View style={styles.moduleInfo}>
          <Text style={styles.moduleTitle} numberOfLines={2}>
            {item.title}
          </Text>
          <Text style={styles.moduleDescription}>{item.description}</Text>
        </View>
        <View style={styles.moduleLock}>
          <Text style={styles.lockIcon}>{isLocked ? '🔒' : '→'}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Módulos de Formação</Text>
        <Text style={styles.headerSubtitle}>17 aulas de aprendizado</Text>
      </View>

      <View style={styles.searchContainer}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar módulo..."
          value={searchText}
          onChangeText={handleSearch}
          placeholderTextColor="#999"
          editable={!loading}
        />
      </View>

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
        </View>
      ) : (
        <FlatList
          data={modules}
          renderItem={renderModule}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContent}
          scrollEnabled={true}
        />
      )}
    </View>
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
    paddingTop: 20,
    paddingBottom: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  headerSubtitle: {
    fontSize: 14,
    color: COLORS.secondary,
    marginTop: 5,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    marginHorizontal: 20,
    marginVertical: 15,
    borderRadius: 8,
    paddingHorizontal: 12,
    elevation: 2,
  },
  searchIcon: {
    fontSize: 18,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 14,
    color: COLORS.darkGray,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  moduleCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  moduleCardLocked: {
    opacity: 0.6,
  },
  moduleNumber: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: COLORS.secondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  moduleNumberCompleted: {
    backgroundColor: COLORS.success,
  },
  moduleNumberText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  moduleInfo: {
    flex: 1,
    marginLeft: 15,
  },
  moduleTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.darkGray,
  },
  moduleDescription: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  moduleLock: {
    marginLeft: 10,
  },
  lockIcon: {
    fontSize: 24,
  },
});
