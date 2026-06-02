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
      default: return '#666';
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
                  <Ionicons name="location-outline" size={14} color="#666" />
                  <Text style={styles.alertLocation}>Sao Paulo, SP</Text>
                </View>
              </View>
            ))
          )}
        </View>

        {/* DICAS DE SEGURANCA */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="shield-checkmark" size={20} color="#3b82f6" />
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
              <Ionicons name="home-outline" size={24} color="#3b82f6" />
              <Text style={styles.tipText}>Procure abrigo em locais elevados</Text>
            </View>
          </View>
        </View>

        {/* HISTORICO DE REPORTES */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="time-outline" size={20} color="#888" />
            <Text style={styles.sectionTitle}>Meus Reportes</Text>
            {alertHistory.length > 0 && (
              <TouchableOpacity onPress={clearHistory} style={styles.clearButton}>
                <Text style={styles.clearButtonText}>Limpar</Text>
              </TouchableOpacity>
            )}
          </View>

          {alertHistory.length === 0 ? (
            <View style={styles.emptyState}>
              <Ionicons name="document-outline" size={48} color="#333" />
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
                <Text style={styles.reportLocation}>{report.location}</Text>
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
                <Ionicons name="close" size={24} color="#888" />
              </TouchableOpacity>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Localizacao</Text>
              <TextInput
                style={styles.input}
                placeholder="Ex: Av. Paulista, altura do MASP"
                placeholderTextColor="#666"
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
                placeholderTextColor="#666"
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
    backgroundColor: '#050505',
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
  reportButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#3b82f6',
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
    color: '#fff',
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
    backgroundColor: '#111',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#222',
  },
  emptyTitle: {
    color: '#777',
    fontSize: 16,
    marginTop: 16,
  },
  emptySubtitle: {
    color: '#555',
    fontSize: 12,
    marginTop: 4,
  },
  alertCard: {
    backgroundColor: '#111',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#222',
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
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  alertRisk: {
    color: '#888',
    fontSize: 12,
    marginTop: 2,
  },
  alertStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(239, 68, 68, 0.2)',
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
    color: '#888',
    fontSize: 13,
    marginBottom: 12,
  },
  alertFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#222',
  },
  alertLocation: {
    color: '#666',
    fontSize: 12,
    marginLeft: 6,
  },
  tipsContainer: {
    gap: 10,
  },
  tipCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#111',
    borderRadius: 12,
    padding: 14,
    gap: 12,
    borderWidth: 1,
    borderColor: '#222',
  },
  tipText: {
    color: '#ccc',
    fontSize: 13,
    flex: 1,
  },
  reportCard: {
    backgroundColor: '#111',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#222',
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
    color: '#888',
    fontSize: 11,
  },
  reportLocation: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
  },
  reportDescription: {
    color: '#777',
    fontSize: 12,
    marginTop: 4,
  },
  reportDate: {
    color: '#555',
    fontSize: 10,
    marginTop: 8,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#111',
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
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    color: '#888',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#1a1a1a',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: '#fff',
    borderWidth: 1,
    borderColor: '#333',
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
    backgroundColor: '#1a1a1a',
    borderWidth: 1,
    borderColor: '#333',
  },
  riskOptionText: {
    color: '#888',
    fontWeight: '600',
  },
  riskOptionTextActive: {
    color: '#fff',
  },
  submitButton: {
    backgroundColor: '#3b82f6',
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
