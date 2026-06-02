// storage/floodStorage.js
// Storage para alertas de enchente

import AsyncStorage from '@react-native-async-storage/async-storage';

const ALERTS_KEY = '@floodvision_alerts';
const HISTORY_KEY = '@floodvision_history';

export const getAlerts = async () => {
  try {
    const data = await AsyncStorage.getItem(ALERTS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Erro ao buscar alertas:', error);
    return [];
  }
};

export const saveAlert = async (alert) => {
  try {
    const alerts = await getAlerts();
    alerts.push(alert);
    await AsyncStorage.setItem(ALERTS_KEY, JSON.stringify(alerts));
    return { success: true, alert };
  } catch (error) {
    console.error('Erro ao salvar alerta:', error);
    return { success: false, message: 'Erro ao salvar alerta' };
  }
};

export const getAlertHistory = async () => {
  try {
    const data = await AsyncStorage.getItem(HISTORY_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Erro ao buscar historico:', error);
    return [];
  }
};

export const saveToHistory = async (report) => {
  try {
    const history = await getAlertHistory();
    history.unshift(report);
    const trimmedHistory = history.slice(0, 20);
    await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(trimmedHistory));
    return { success: true };
  } catch (error) {
    console.error('Erro ao salvar no historico:', error);
    return { success: false };
  }
};

export const clearAlertHistory = async () => {
  try {
    await AsyncStorage.removeItem(HISTORY_KEY);
    return { success: true };
  } catch (error) {
    console.error('Erro ao limpar historico:', error);
    return { success: false };
  }
};
