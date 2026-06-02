// app/(tabs)/perfil.js
// Tela de Perfil - FloodVision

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

export default function PerfilScreen() {
  const router = useRouter();
  const { user, loading: authLoading, logout } = useAuth();
  const { alertHistory, floodPoints, clearHistory } = useFlood();

  useEffect(() => {
    if (!authLoading && !user) {
      router.replace('/');
    }
  }, [user, authLoading]);

  if (authLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#3b82f6" />
      </View>
    );
  }

  const activeAlerts = floodPoints.filter(p => p.status === 'ativo').length;
  const highRiskAlerts = floodPoints.filter(p => p.riskLevel === 'alto').length;

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Perfil</Text>
          <Text style={styles.subtitle}>Sua conta FloodVision</Text>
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
              <Ionicons name="person" size={40} color="#3b82f6" />
            </View>
          </View>
          <Text style={styles.userName}>{user?.name}</Text>
          <Text style={styles.userEmail}>{user?.email}</Text>
          <View style={styles.badgeContainer}>
            <View style={styles.badge}>
              <Ionicons name="shield-checkmark" size={14} color="#22c55e" />
              <Text style={styles.badgeText}>Cidadao Ativo</Text>
            </View>
          </View>
        </View>

        {/* ESTATISTICAS */}
        <View style={styles.statsSection}>
          <Text style={styles.sectionTitle}>Estatisticas</Text>
          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <Ionicons name="document-text" size={24} color="#3b82f6" />
              <Text style={styles.statNumber}>{alertHistory.length}</Text>
              <Text style={styles.statLabel}>Reportes Enviados</Text>
            </View>
            <View style={styles.statCard}>
              <Ionicons name="alert-circle" size={24} color="#ef4444" />
              <Text style={styles.statNumber}>{activeAlerts}</Text>
              <Text style={styles.statLabel}>Alertas Ativos</Text>
            </View>
            <View style={styles.statCard}>
              <Ionicons name="warning" size={24} color="#f59e0b" />
              <Text style={styles.statNumber}>{highRiskAlerts}</Text>
              <Text style={styles.statLabel}>Alto Risco</Text>
            </View>
          </View>
        </View>

        {/* CONFIGURACOES */}
        <View style={styles.settingsSection}>
          <Text style={styles.sectionTitle}>Configuracoes</Text>
          
          <View style={styles.settingsCard}>
            <TouchableOpacity style={styles.settingItem}>
              <View style={styles.settingIcon}>
                <Ionicons name="notifications-outline" size={22} color="#3b82f6" />
              </View>
              <View style={styles.settingInfo}>
                <Text style={styles.settingTitle}>Notificacoes</Text>
                <Text style={styles.settingSubtitle}>Alertas e avisos</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#666" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.settingItem}>
              <View style={styles.settingIcon}>
                <Ionicons name="location-outline" size={22} color="#22c55e" />
              </View>
              <View style={styles.settingInfo}>
                <Text style={styles.settingTitle}>Localizacao</Text>
                <Text style={styles.settingSubtitle}>Sao Paulo, SP</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#666" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.settingItem}>
              <View style={styles.settingIcon}>
                <Ionicons name="moon-outline" size={22} color="#8b5cf6" />
              </View>
              <View style={styles.settingInfo}>
                <Text style={styles.settingTitle}>Tema</Text>
                <Text style={styles.settingSubtitle}>Escuro</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#666" />
            </TouchableOpacity>
          </View>
        </View>

        {/* INFORMACOES DO APP */}
        <View style={styles.infoSection}>
          <Text style={styles.sectionTitle}>Sobre o App</Text>
          
          <View style={styles.infoCard}>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Versao</Text>
              <Text style={styles.infoValue}>1.0.0</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Desenvolvido por</Text>
              <Text style={styles.infoValue}>FIAP MDI</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Ultima Atualizacao</Text>
              <Text style={styles.infoValue}>Junho 2026</Text>
            </View>
          </View>

          <View style={styles.aiDisclaimer}>
            <Ionicons name="information-circle" size={20} color="#3b82f6" />
            <Text style={styles.aiDisclaimerText}>
              Este app utiliza dados mockados para demonstracao. 
              Em producao, integraria com APIs de clima e IA para 
              previsao de enchentes em tempo real.
            </Text>
          </View>
        </View>

        {/* ACOES */}
        <View style={styles.actionsSection}>
          {alertHistory.length > 0 && (
            <TouchableOpacity style={styles.clearButton} onPress={clearHistory}>
              <Ionicons name="trash-outline" size={20} color="#ef4444" />
              <Text style={styles.clearButtonText}>Limpar Historico de Reportes</Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity style={styles.logoutFullButton} onPress={logout}>
            <Ionicons name="log-out-outline" size={20} color="#fff" />
            <Text style={styles.logoutFullButtonText}>Sair da Conta</Text>
          </TouchableOpacity>
        </View>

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
    borderColor: '#3b82f6',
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
  badgeContainer: {
    marginTop: 12,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(34, 197, 94, 0.15)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 6,
  },
  badgeText: {
    color: '#22c55e',
    fontSize: 12,
    fontWeight: '600',
  },
  statsSection: {
    padding: 20,
  },
  sectionTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 10,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#111',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#222',
  },
  statNumber: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 8,
  },
  statLabel: {
    color: '#777',
    fontSize: 10,
    marginTop: 4,
    textAlign: 'center',
  },
  settingsSection: {
    padding: 20,
    paddingTop: 0,
  },
  settingsCard: {
    backgroundColor: '#111',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#222',
    overflow: 'hidden',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#222',
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#1a1a1a',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  settingInfo: {
    flex: 1,
  },
  settingTitle: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  settingSubtitle: {
    color: '#666',
    fontSize: 12,
    marginTop: 2,
  },
  infoSection: {
    padding: 20,
    paddingTop: 0,
  },
  infoCard: {
    backgroundColor: '#111',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#222',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#222',
  },
  infoLabel: {
    color: '#777',
    fontSize: 14,
  },
  infoValue: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
  },
  aiDisclaimer: {
    flexDirection: 'row',
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    borderRadius: 12,
    padding: 14,
    marginTop: 16,
    gap: 10,
  },
  aiDisclaimerText: {
    flex: 1,
    color: '#888',
    fontSize: 12,
    lineHeight: 18,
  },
  actionsSection: {
    padding: 20,
    paddingTop: 0,
    gap: 12,
  },
  clearButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    borderRadius: 12,
    padding: 16,
    gap: 8,
  },
  clearButtonText: {
    color: '#ef4444',
    fontSize: 14,
    fontWeight: '600',
  },
  logoutFullButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ef4444',
    borderRadius: 12,
    padding: 16,
    gap: 8,
  },
  logoutFullButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
});
