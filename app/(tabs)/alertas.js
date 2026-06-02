// app/(tabs)/alertas.js
// Tela de Alertas e Reportes - FloodVision

import { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  TextInput,
  Alert,
  Modal,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

import { useFlood } from '../../context/FloodContext';

export default function AlertasScreen() {
  const { floodPoints, alertHistory, reportFlood, clearHistory } = useFlood();
  const [modalVisible, setModalVisible] = useState(false);
  const [reportLocation, setReportLocation] = useState('');
  const [reportDescription, setReportDescription] = useState('');
  const [selectedRisk, setSelectedRisk] = useState('medio');

  const handleReport = async () => {
    if (!reportLocation.trim()) {
      Alert.alert('Erro', 'Informe a localizacao');
      return;
    }

    const result = await reportFlood({
      location: reportLocation,
      description: reportDescription,
      riskLevel: selectedRisk,
    });

    if (result.success) {
      Alert.alert('Sucesso', 'Reporte enviado com sucesso!');
      setReportLocation('');
      setReportDescription('');
      setSelectedRisk('medio');
      setModalVisible(false);
    } else {
      Alert.alert('Erro', 'Nao foi possivel enviar o reporte');
    }
  };

  const getRiskColor = (level) => {
    switch (level) {
      case 'alto': return '#ef4444';
      case 'medio': return '#f59e0b';
      case 'baixo': return '#22c55e';
      default: return '#94a3b8';
    }
  };

  const activeAlerts = floodPoints.filter(p => p.status === 'ativo');

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Alertas</Text>
          <Text style={styles.subtitle}>Monitore e reporte enchentes</Text>
        </View>
        <TouchableOpacity
          style={styles.reportButton}
          onPress={() => setModalVisible(true)}
        >
          <Ionicons name="add" size={20} color="#fff" />
          <Text style={styles.reportButtonText}>Reportar</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* ALERTAS ATIVOS */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="alert-circle" size={20} color="#ef4444" />
            <Text style={styles.sectionTitle}>Alertas Ativos ({activeAlerts.length})</Text>
          </View>

          {activeAlerts.length === 0 ? (
            <View style={styles.emptyState}>
              <Ionicons name="checkmark-circle" size={48} color="#22c55e" />
              <Text style={styles.emptyTitle}>Nenhum alerta ativo</Text>
              <Text style={styles.emptySubtitle}>A cidade esta segura no momento</Text>
            </View>
          ) : (
            activeAlerts.map((alert) => (
              <View key={alert.id} style={styles.alertCard}>
                <View style={styles.alertHeader}>
                  <View
                    style={[
                      styles.riskIndicator,
                      { backgroundColor: getRiskColor(alert.riskLevel) },
                    ]}
                  />
                  <View style={styles.alertInfo}>
                    <Text style={styles.alertName}>{alert.name}</Text>
                    <Text style={styles.alertRisk}>
                      Risco {alert.riskLevel.charAt(0).toUpperCase() + alert.riskLevel.slice(1)}
                    </Text>
                  </View>
                  <View style={styles.alertStatus}>
                    <View style={styles.pulsingDot} />
                    <Text style={styles.alertStatusText}>ATIVO</Text>
                  </View>
                </View>
                <Text style={styles.alertDescription}>{alert.description}</Text>
                <View style={styles.alertFooter}>
                  <Ionicons name="location-outline" size={14} color="#94a3b8" />
                  <Text style={styles.alertLocation}>Sao Paulo, SP</Text>
                </View>
              </View>
            ))
          )}
        </View>

        {/* DICAS DE SEGURANCA */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="shield-checkmark" size={20} color="#0ea5e9" />
            <Text style={styles.sectionTitle}>Dicas de Seguranca</Text>
          </View>

          <View style={styles.tipsContainer}>
            <View style={styles.tipCard}>
              <Ionicons name="car-outline" size={24} color="#f59e0b" />
              <Text style={styles.tipText}>Evite transitar por areas alagadas de carro</Text>
            </View>
            <View style={styles.tipCard}>
              <Ionicons name="flash-outline" size={24} color="#ef4444" />
              <Text style={styles.tipText}>Desligue a energia em caso de enchente</Text>
            </View>
            <View style={styles.tipCard}>
              <Ionicons name="call-outline" size={24} color="#22c55e" />
              <Text style={styles.tipText}>Defesa Civil: 199 | Bombeiros: 193</Text>
            </View>
            <View style={styles.tipCard}>
              <Ionicons name="home-outline" size={24} color="#0ea5e9" />
              <Text style={styles.tipText}>Procure abrigo em locais elevados</Text>
            </View>
          </View>
        </View>

        {/* HISTORICO DE REPORTES */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="time-outline" size={20} color="#64748b" />
            <Text style={styles.sectionTitle}>Meus Reportes</Text>
            {alertHistory.length > 0 && (
              <TouchableOpacity onPress={clearHistory} style={styles.clearButton}>
                <Text style={styles.clearButtonText}>Limpar</Text>
              </TouchableOpacity>
            )}
          </View>

          {alertHistory.length === 0 ? (
            <View style={styles.emptyState}>
              <Ionicons name="document-outline" size={48} color="#cbd5e1" />
              <Text style={styles.emptyTitle}>Nenhum reporte</Text>
              <Text style={styles.emptySubtitle}>Seus reportes aparecerao aqui</Text>
            </View>
          ) : (
            alertHistory.map((report) => (
              <View key={report.id} style={styles.reportCard}>
                <View style={styles.reportHeader}>
                  <View
                    style={[
                      styles.reportRiskBadge,
                      { backgroundColor: getRiskColor(report.riskLevel) + '20' },
                    ]}
                  >
                    <Text
                      style={[
                        styles.reportRiskText,
                        { color: getRiskColor(report.riskLevel) },
                      ]}
                    >
                      {report.riskLevel.toUpperCase()}
                    </Text>
                  </View>
                  <Text style={styles.reportStatus}>
                    {report.status === 'pendente' ? 'Pendente' : 'Verificado'}
                  </Text>
                </View>
                <Text style={styles.reportLocationText}>{report.location}</Text>
                {report.description && (
                  <Text style={styles.reportDescription}>{report.description}</Text>
                )}
                <Text style={styles.reportDate}>
                  {new Date(report.createdAt).toLocaleString('pt-BR')}
                </Text>
              </View>
            ))
          )}
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* MODAL DE REPORTE */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Reportar Enchente</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Ionicons name="close" size={24} color="#64748b" />
              </TouchableOpacity>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Localizacao</Text>
              <TextInput
                style={styles.input}
                placeholder="Ex: Av. Paulista, altura do MASP"
                placeholderTextColor="#94a3b8"
                value={reportLocation}
                onChangeText={setReportLocation}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Nivel de Risco</Text>
              <View style={styles.riskSelector}>
                {['baixo', 'medio', 'alto'].map((risk) => (
                  <TouchableOpacity
                    key={risk}
                    style={[
                      styles.riskOption,
                      selectedRisk === risk && {
                        backgroundColor: getRiskColor(risk),
                        borderColor: getRiskColor(risk),
                      },
                    ]}
                    onPress={() => setSelectedRisk(risk)}
                  >
                    <Text
                      style={[
                        styles.riskOptionText,
                        selectedRisk === risk && styles.riskOptionTextActive,
                      ]}
                    >
                      {risk.charAt(0).toUpperCase() + risk.slice(1)}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Descricao (opcional)</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Descreva a situacao..."
                placeholderTextColor="#94a3b8"
                value={reportDescription}
                onChangeText={setReportDescription}
                multiline
                numberOfLines={3}
              />
            </View>

            <TouchableOpacity style={styles.submitButton} onPress={handleReport}>
              <Text style={styles.submitButtonText}>Enviar Reporte</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f9ff',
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
  reportButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0ea5e9',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
    gap: 6,
  },
  reportButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
  section: {
    padding: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 8,
  },
  sectionTitle: {
    color: '#0c4a6e',
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
  },
  clearButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  clearButtonText: {
    color: '#ef4444',
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e0f2fe',
  },
  emptyTitle: {
    color: '#64748b',
    fontSize: 16,
    marginTop: 16,
  },
  emptySubtitle: {
    color: '#94a3b8',
    fontSize: 12,
    marginTop: 4,
  },
  alertCard: {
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
  alertHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  riskIndicator: {
    width: 4,
    height: 40,
    borderRadius: 2,
    marginRight: 12,
  },
  alertInfo: {
    flex: 1,
  },
  alertName: {
    color: '#0c4a6e',
    fontSize: 16,
    fontWeight: '600',
  },
  alertRisk: {
    color: '#64748b',
    fontSize: 12,
    marginTop: 2,
  },
  alertStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fef2f2',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  pulsingDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#ef4444',
    marginRight: 6,
  },
  alertStatusText: {
    color: '#ef4444',
    fontSize: 10,
    fontWeight: '700',
  },
  alertDescription: {
    color: '#64748b',
    fontSize: 13,
    marginBottom: 12,
  },
  alertFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#e0f2fe',
  },
  alertLocation: {
    color: '#94a3b8',
    fontSize: 12,
    marginLeft: 6,
  },
  tipsContainer: {
    gap: 10,
  },
  tipCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 14,
    gap: 12,
    borderWidth: 1,
    borderColor: '#e0f2fe',
  },
  tipText: {
    color: '#475569',
    fontSize: 13,
    flex: 1,
  },
  reportCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e0f2fe',
  },
  reportHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  reportRiskBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  reportRiskText: {
    fontSize: 10,
    fontWeight: '700',
  },
  reportStatus: {
    color: '#64748b',
    fontSize: 11,
  },
  reportLocationText: {
    color: '#0c4a6e',
    fontSize: 14,
    fontWeight: '500',
  },
  reportDescription: {
    color: '#64748b',
    fontSize: 12,
    marginTop: 4,
  },
  reportDate: {
    color: '#94a3b8',
    fontSize: 10,
    marginTop: 8,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  modalTitle: {
    color: '#0c4a6e',
    fontSize: 20,
    fontWeight: 'bold',
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    color: '#475569',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#f8fafc',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: '#0c4a6e',
    borderWidth: 1,
    borderColor: '#e0f2fe',
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  riskSelector: {
    flexDirection: 'row',
    gap: 10,
  },
  riskOption: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e0f2fe',
  },
  riskOptionText: {
    color: '#64748b',
    fontWeight: '600',
  },
  riskOptionTextActive: {
    color: '#fff',
  },
  submitButton: {
    backgroundColor: '#0ea5e9',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
