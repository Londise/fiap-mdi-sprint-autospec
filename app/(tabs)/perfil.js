// app/(tabs)/perfil.js
// Tela de Perfil do usuario

import { useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Image,
} from 'react-native';
import { useRouter } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons'
import Feather from '@expo/vector-icons/Feather'

import { useAuth } from '../../context/AuthContext';
import { useCars } from '../../context/CarsContext';

export default function PerfilScreen() {
  const router = useRouter();

  const { user, loading: authLoading, logout } = useAuth();
  const { comparisonHistory, loading: carsLoading, clearHistory, refreshHistory } = useCars();

  // Redireciona para login se nao tiver usuario logado
  useEffect(() => {
    if (!authLoading && !user) {
      router.replace('/');
    }
  }, [user, authLoading]);

  // Atualiza historico ao entrar na tela
  useEffect(() => {
    refreshHistory();
  }, []);

  // Loading global
  if (authLoading || carsLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#06b6d4" />
      </View>
    );
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Perfil</Text>
          <Text style={styles.subtitle}>Gerencie sua conta</Text>
        </View>

        <TouchableOpacity style={styles.logoutButton} onPress={logout}>
          <Text style={styles.logoutText}>Sair</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* INFORMACOES DO USUARIO */}
        <View style={styles.profileSection}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Feather name="user" size={40} color="#06b6d4" />
            </View>
          </View>

          <Text style={styles.userName}>{user?.name}</Text>
          <Text style={styles.userEmail}>{user?.email}</Text>
        </View>

        {/* ESTATISTICAS */}
        <View style={styles.statsSection}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{comparisonHistory.length}</Text>
            <Text style={styles.statLabel}>Comparacoes</Text>
          </View>
        </View>

        {/* HISTORICO DE COMPARACOES */}
        <View style={styles.historySection}>
          <View style={styles.historyHeader}>
            <Text style={styles.historyTitle}>Historico de Comparacoes</Text>

            {comparisonHistory.length > 0 && (
              <TouchableOpacity onPress={clearHistory}>
                <Text style={styles.clearText}>Limpar</Text>
              </TouchableOpacity>
            )}
          </View>

          {comparisonHistory.length === 0 ? (
            <View style={styles.emptyHistory}>
              <Feather name="clock" size={48} color="#333" />
              <Text style={styles.emptyText}>Nenhuma comparacao recente</Text>
              <Text style={styles.emptySubtext}>
                Suas comparacoes aparecerão aqui
              </Text>
            </View>
          ) : (
            comparisonHistory.map((comparison) => (
              <View key={comparison.id} style={styles.historyCard}>
                <View style={styles.historyCardHeader}>
                  <Ionicons name="git-compare-outline" size={16} color="#06b6d4" />
                  <Text style={styles.historyDate}>
                    {formatDate(comparison.date)}
                  </Text>
                </View>

                <View style={styles.historyCarsList}>
                  {comparison.cars.map((car, index) => (
                    <View key={car.id} style={styles.historyCarItem}>
                      {car.imagem ? (
                        <Image
                          source={{ uri: car.imagem }}
                          style={styles.historyCarImage}
                        />
                      ) : (
                        <View style={styles.historyCarImagePlaceholder}>
                          <Feather name="image" size={16} color="#666" />
                        </View>
                      )}

                      <View style={styles.historyCarInfo}>
                        <Text style={styles.historyCarBrand}>{car.marca}</Text>
                        <Text style={styles.historyCarModel}>{car.modelo}</Text>
                        <Text style={styles.historyCarYear}>
                          {car.ano} - {car.versao}
                        </Text>
                      </View>

                      {index < comparison.cars.length - 1 && (
                        <View style={styles.vsContainer}>
                          <Text style={styles.vsText}>vs</Text>
                        </View>
                      )}
                    </View>
                  ))}
                </View>
              </View>
            ))
          )}
        </View>

        {/* ESPACAMENTO INFERIOR */}
        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#050505',
  },

  loadingContainer: {
    flex: 1,
    backgroundColor: '#050505',
    justifyContent: 'center',
    alignItems: 'center',
  },

  header: {
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#0d0d0d',
    borderBottomWidth: 1,
    borderBottomColor: '#1a1a1a',
  },

  title: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },

  subtitle: {
    color: '#777',
    marginTop: 4,
  },

  logoutButton: {
    backgroundColor: '#161616',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
  },

  logoutText: {
    color: '#ef4444',
    fontWeight: '600',
  },

  profileSection: {
    alignItems: 'center',
    paddingVertical: 30,
    borderBottomWidth: 1,
    borderBottomColor: '#1a1a1a',
  },

  avatarContainer: {
    marginBottom: 16,
  },

  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#111',
    borderWidth: 2,
    borderColor: '#06b6d4',
    justifyContent: 'center',
    alignItems: 'center',
  },

  userName: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },

  userEmail: {
    color: '#777',
    fontSize: 14,
    marginTop: 4,
  },

  statsSection: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingVertical: 20,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#1a1a1a',
  },

  statCard: {
    backgroundColor: '#111',
    borderRadius: 16,
    paddingVertical: 20,
    paddingHorizontal: 40,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#222',
  },

  statNumber: {
    color: '#06b6d4',
    fontSize: 32,
    fontWeight: 'bold',
  },

  statLabel: {
    color: '#777',
    fontSize: 12,
    marginTop: 4,
    textTransform: 'uppercase',
  },

  historySection: {
    padding: 20,
  },

  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },

  historyTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },

  clearText: {
    color: '#ef4444',
    fontWeight: '600',
  },

  emptyHistory: {
    alignItems: 'center',
    paddingVertical: 40,
    backgroundColor: '#111',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#222',
  },

  emptyText: {
    color: '#777',
    fontSize: 16,
    marginTop: 16,
  },

  emptySubtext: {
    color: '#555',
    fontSize: 12,
    marginTop: 4,
  },

  historyCard: {
    backgroundColor: '#111',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#222',
  },

  historyCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#222',
  },

  historyDate: {
    color: '#777',
    fontSize: 12,
    marginLeft: 8,
  },

  historyCarsList: {
    gap: 8,
  },

  historyCarItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  historyCarImage: {
    width: 50,
    height: 50,
    borderRadius: 8,
    backgroundColor: '#222',
  },

  historyCarImagePlaceholder: {
    width: 50,
    height: 50,
    borderRadius: 8,
    backgroundColor: '#222',
    justifyContent: 'center',
    alignItems: 'center',
  },

  historyCarInfo: {
    flex: 1,
    marginLeft: 12,
  },

  historyCarBrand: {
    color: '#06b6d4',
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
  },

  historyCarModel: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },

  historyCarYear: {
    color: '#777',
    fontSize: 11,
  },

  vsContainer: {
    backgroundColor: '#1a1a1a',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    marginLeft: 8,
  },

  vsText: {
    color: '#666',
    fontSize: 10,
    fontWeight: '600',
  },
});
