// app/(tabs)/home.js
// Tela principal com mapa de enchentes - FloodVision

import { useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';

import { useAuth } from '../../context/AuthContext';
import { useFlood } from '../../context/FloodContext';

export default function HomeScreen() {
  const router = useRouter();
  const { user, loading: authLoading, logout } = useAuth();
  const {
    floodPoints,
    weather,
    loading: floodLoading,
    selectedFilter,
    setSelectedFilter,
    getFilteredPoints,
    getActiveAlertsCount,
    getHighRiskCount,
  } = useFlood();

  useEffect(() => {
    if (!authLoading && !user) {
      router.replace('/');
    }
  }, [user, authLoading]);

  if (authLoading || floodLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#0ea5e9" />
      </View>
    );
  }

  const filteredPoints = getFilteredPoints();
  const filters = [
    { key: 'todos', label: 'Todos' },
    { key: 'alto', label: 'Alto Risco' },
    { key: 'medio', label: 'Medio' },
    { key: 'baixo', label: 'Baixo' },
  ];

  const getRiskColor = (level) => {
    switch (level) {
      case 'alto': return '#ef4444';
      case 'medio': return '#f59e0b';
      case 'baixo': return '#22c55e';
      default: return '#94a3b8';
    }
  };

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>FloodVision</Text>
          <Text style={styles.subtitle}>Ola, {user?.name}!</Text>
        </View>
        <TouchableOpacity style={styles.logoutButton} onPress={logout}>
          <Text style={styles.logoutText}>Sair</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* CARDS DE STATUS */}
        <View style={styles.statsContainer}>
          <View style={[styles.statCard, { borderColor: '#fecaca' }]}>
            <Ionicons name="alert-circle" size={24} color="#ef4444" />
            <Text style={styles.statNumber}>{getActiveAlertsCount()}</Text>
            <Text style={styles.statLabel}>Alertas Ativos</Text>
          </View>
          <View style={[styles.statCard, { borderColor: '#fed7aa' }]}>
            <Ionicons name="warning" size={24} color="#f59e0b" />
            <Text style={styles.statNumber}>{getHighRiskCount()}</Text>
            <Text style={styles.statLabel}>Alto Risco</Text>
          </View>
        </View>

        {/* CLIMA */}
        {weather && (
          <View style={styles.weatherCard}>
            <View style={styles.weatherHeader}>
              <Ionicons name="cloud" size={24} color="#0ea5e9" />
              <Text style={styles.weatherTitle}>Condicoes Climaticas</Text>
            </View>
            <View style={styles.weatherGrid}>
              <View style={styles.weatherItem}>
                <Text style={styles.weatherValue}>{weather.temperature}C</Text>
                <Text style={styles.weatherLabel}>Temperatura</Text>
              </View>
              <View style={styles.weatherItem}>
                <Text style={styles.weatherValue}>{weather.humidity}%</Text>
                <Text style={styles.weatherLabel}>Umidade</Text>
              </View>
              <View style={styles.weatherItem}>
                <Text style={styles.weatherValue}>{weather.precipitation}mm</Text>
                <Text style={styles.weatherLabel}>Precipitacao</Text>
              </View>
            </View>
            <Text style={styles.weatherForecast}>{weather.forecast}</Text>
          </View>
        )}

        {/* MAPA SIMPLIFICADO DE SAO PAULO */}
        <View style={styles.mapSection}>
          <Text style={styles.sectionTitle}>Mapa de Enchentes - Sao Paulo</Text>
          
          <View style={styles.mapContainer}>
            {/* Representacao simplificada do mapa */}
            <View style={styles.mapBackground}>
              {/* Contorno estilizado de SP */}
              <View style={styles.mapOutline}>
                <Text style={styles.mapLabel}>SAO PAULO</Text>
                
                {/* Pontos de enchente posicionados no "mapa" */}
                {filteredPoints.map((point) => (
                  <View
                    key={point.id}
                    style={[
                      styles.floodPoint,
                      {
                        backgroundColor: getRiskColor(point.riskLevel),
                        // Posicoes aproximadas baseadas nas coordenadas
                        top: `${((point.latitude + 23.7) / 0.3) * 100}%`,
                        left: `${((point.longitude + 46.8) / 0.4) * 100}%`,
                      },
                    ]}
                  >
                    <View style={styles.floodPointInner} />
                  </View>
                ))}

                {/* Legenda de zonas */}
                <View style={styles.zoneLabel} style={{ position: 'absolute', top: '20%', left: '20%' }}>
                  <Text style={styles.zoneLabelText}>Zona Norte</Text>
                </View>
                <View style={styles.zoneLabel} style={{ position: 'absolute', top: '50%', left: '10%' }}>
                  <Text style={styles.zoneLabelText}>Zona Oeste</Text>
                </View>
                <View style={styles.zoneLabel} style={{ position: 'absolute', top: '50%', right: '10%' }}>
                  <Text style={styles.zoneLabelText}>Zona Leste</Text>
                </View>
                <View style={styles.zoneLabel} style={{ position: 'absolute', bottom: '20%', left: '40%' }}>
                  <Text style={styles.zoneLabelText}>Zona Sul</Text>
                </View>
              </View>
            </View>

            {/* Legenda */}
            <View style={styles.legend}>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: '#ef4444' }]} />
                <Text style={styles.legendText}>Alto Risco</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: '#f59e0b' }]} />
                <Text style={styles.legendText}>Medio Risco</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: '#22c55e' }]} />
                <Text style={styles.legendText}>Baixo Risco</Text>
              </View>
            </View>
          </View>
        </View>

        {/* FILTROS */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filtersContainer}
        >
          {filters.map((filter) => (
            <TouchableOpacity
              key={filter.key}
              style={[
                styles.filterButton,
                selectedFilter === filter.key && styles.filterButtonActive,
              ]}
              onPress={() => setSelectedFilter(filter.key)}
            >
              <Text
                style={[
                  styles.filterButtonText,
                  selectedFilter === filter.key && styles.filterButtonTextActive,
                ]}
              >
                {filter.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* LISTA DE PONTOS */}
        <View style={styles.pointsSection}>
          <Text style={styles.sectionTitle}>
            Focos de Enchente ({filteredPoints.length})
          </Text>

          {filteredPoints.map((point) => (
            <View key={point.id} style={styles.pointCard}>
              <View style={styles.pointHeader}>
                <View
                  style={[
                    styles.riskBadge,
                    { backgroundColor: getRiskColor(point.riskLevel) + '20' },
                  ]}
                >
                  <View
                    style={[
                      styles.riskDot,
                      { backgroundColor: getRiskColor(point.riskLevel) },
                    ]}
                  />
                  <Text
                    style={[
                      styles.riskText,
                      { color: getRiskColor(point.riskLevel) },
                    ]}
                  >
                    {point.riskLevel.toUpperCase()}
                  </Text>
                </View>
                <View
                  style={[
                    styles.statusBadge,
                    point.status === 'ativo' ? styles.statusActive : styles.statusMonitoring,
                  ]}
                >
                  <Text style={[
                    styles.statusText,
                    point.status === 'ativo' ? styles.statusTextActive : styles.statusTextMonitoring
                  ]}>
                    {point.status === 'ativo' ? 'ATIVO' : 'MONITORANDO'}
                  </Text>
                </View>
              </View>

              <Text style={styles.pointName}>{point.name}</Text>
              <Text style={styles.pointDescription}>{point.description}</Text>

              <View style={styles.pointFooter}>
                <Ionicons name="time-outline" size={14} color="#94a3b8" />
                <Text style={styles.pointTime}>
                  Atualizado: {new Date(point.updatedAt).toLocaleTimeString('pt-BR')}
                </Text>
              </View>
            </View>
          ))}
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f9ff',
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: '#f0f9ff',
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
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0f2fe',
  },
  title: {
    color: '#0c4a6e',
    fontSize: 22,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#64748b',
    marginTop: 4,
  },
  logoutButton: {
    backgroundColor: '#fef2f2',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#fecaca',
  },
  logoutText: {
    color: '#ef4444',
    fontWeight: '600',
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingTop: 20,
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    shadowColor: '#0ea5e9',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  statNumber: {
    color: '#0c4a6e',
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 8,
  },
  statLabel: {
    color: '#64748b',
    fontSize: 12,
    marginTop: 4,
  },
  weatherCard: {
    margin: 20,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e0f2fe',
    shadowColor: '#0ea5e9',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  weatherHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  weatherTitle: {
    color: '#0c4a6e',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  weatherGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 12,
  },
  weatherItem: {
    alignItems: 'center',
  },
  weatherValue: {
    color: '#0ea5e9',
    fontSize: 20,
    fontWeight: 'bold',
  },
  weatherLabel: {
    color: '#64748b',
    fontSize: 11,
    marginTop: 2,
  },
  weatherForecast: {
    color: '#f59e0b',
    fontSize: 12,
    textAlign: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#e0f2fe',
  },
  mapSection: {
    paddingHorizontal: 20,
  },
  sectionTitle: {
    color: '#0c4a6e',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  mapContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e0f2fe',
    shadowColor: '#0ea5e9',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  mapBackground: {
    height: 280,
    backgroundColor: '#e0f2fe',
    borderRadius: 12,
    overflow: 'hidden',
  },
  mapOutline: {
    flex: 1,
    borderWidth: 2,
    borderColor: '#7dd3fc',
    borderRadius: 12,
    margin: 10,
    position: 'relative',
    backgroundColor: '#f0f9ff',
  },
  mapLabel: {
    position: 'absolute',
    top: 10,
    alignSelf: 'center',
    color: '#0284c7',
    fontSize: 14,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  zoneLabelText: {
    color: '#64748b',
    fontSize: 10,
  },
  floodPoint: {
    position: 'absolute',
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  floodPointInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.7)',
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
    marginTop: 12,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 6,
  },
  legendText: {
    color: '#64748b',
    fontSize: 11,
  },
  filtersContainer: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    gap: 10,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#ffffff',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#e0f2fe',
  },
  filterButtonActive: {
    backgroundColor: '#0ea5e9',
    borderColor: '#0ea5e9',
  },
  filterButtonText: {
    color: '#64748b',
    fontWeight: '600',
  },
  filterButtonTextActive: {
    color: '#fff',
  },
  pointsSection: {
    paddingHorizontal: 20,
  },
  pointCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e0f2fe',
    shadowColor: '#0ea5e9',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  pointHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  riskBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  riskDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  riskText: {
    fontSize: 11,
    fontWeight: '700',
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusActive: {
    backgroundColor: '#fef2f2',
  },
  statusMonitoring: {
    backgroundColor: '#e0f2fe',
  },
  statusText: {
    fontSize: 10,
    fontWeight: '700',
  },
  statusTextActive: {
    color: '#ef4444',
  },
  statusTextMonitoring: {
    color: '#0ea5e9',
  },
  pointName: {
    color: '#0c4a6e',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  pointDescription: {
    color: '#64748b',
    fontSize: 13,
    marginBottom: 12,
  },
  pointFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#e0f2fe',
  },
  pointTime: {
    color: '#94a3b8',
    fontSize: 11,
    marginLeft: 6,
  },
});
