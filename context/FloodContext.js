// context/FloodContext.js
// Estado global de alertas de enchente

import { createContext, useContext, useState, useEffect } from 'react';
import { getAlerts, saveAlert, getAlertHistory, clearAlertHistory } from '../storage/floodStorage';

const FloodContext = createContext({});

// Dados mockados de focos de enchente em Sao Paulo
const MOCK_FLOOD_POINTS = [
  {
    id: '1',
    name: 'Marginal Tiete - Ponte das Bandeiras',
    latitude: -23.5245,
    longitude: -46.6678,
    riskLevel: 'alto',
    status: 'ativo',
    description: 'Alagamento severo na pista expressa',
    updatedAt: new Date().toISOString(),
  },
  {
    id: '2',
    name: 'Marginal Pinheiros - CEAGESP',
    latitude: -23.5374,
    longitude: -46.7336,
    riskLevel: 'medio',
    status: 'ativo',
    description: 'Ponto de alagamento recorrente',
    updatedAt: new Date().toISOString(),
  },
  {
    id: '3',
    name: 'Praca da Se - Centro',
    latitude: -23.5505,
    longitude: -46.6333,
    riskLevel: 'baixo',
    status: 'monitorando',
    description: 'Area sob monitoramento preventivo',
    updatedAt: new Date().toISOString(),
  },
  {
    id: '4',
    name: 'Av. do Estado - Ipiranga',
    latitude: -23.5820,
    longitude: -46.6079,
    riskLevel: 'alto',
    status: 'ativo',
    description: 'Enchente ativa, evite a regiao',
    updatedAt: new Date().toISOString(),
  },
  {
    id: '5',
    name: 'Av. Aricanduva',
    latitude: -23.5630,
    longitude: -46.5180,
    riskLevel: 'medio',
    status: 'ativo',
    description: 'Acumulo de agua nas pistas',
    updatedAt: new Date().toISOString(),
  },
  {
    id: '6',
    name: 'Lapa - Baixada',
    latitude: -23.5203,
    longitude: -46.7012,
    riskLevel: 'alto',
    status: 'ativo',
    description: 'Ruas alagadas, transito interrompido',
    updatedAt: new Date().toISOString(),
  },
  {
    id: '7',
    name: 'Jabaquara',
    latitude: -23.6300,
    longitude: -46.6417,
    riskLevel: 'baixo',
    status: 'monitorando',
    description: 'Possivel risco nas proximas horas',
    updatedAt: new Date().toISOString(),
  },
  {
    id: '8',
    name: 'Vila Prudente',
    latitude: -23.5836,
    longitude: -46.5737,
    riskLevel: 'medio',
    status: 'ativo',
    description: 'Nivel de agua subindo',
    updatedAt: new Date().toISOString(),
  },
];

// Dados mockados de clima
const MOCK_WEATHER = {
  temperature: 24,
  humidity: 85,
  precipitation: 45,
  condition: 'Chuva Moderada',
  forecast: 'Previsao de chuvas fortes nas proximas 3 horas',
  windSpeed: 25,
  lastUpdate: new Date().toISOString(),
};

export function FloodProvider({ children }) {
  const [floodPoints, setFloodPoints] = useState([]);
  const [weather, setWeather] = useState(null);
  const [alertHistory, setAlertHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedFilter, setSelectedFilter] = useState('todos');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      // Carrega dados mockados
      setFloodPoints(MOCK_FLOOD_POINTS);
      setWeather(MOCK_WEATHER);
      
      // Carrega historico do AsyncStorage
      const history = await getAlertHistory();
      setAlertHistory(history);
    } catch (error) {
      console.error('Erro ao carregar dados:', error);
    } finally {
      setLoading(false);
    }
  };

  const getFilteredPoints = () => {
    if (selectedFilter === 'todos') return floodPoints;
    return floodPoints.filter(point => point.riskLevel === selectedFilter);
  };

  const getActiveAlertsCount = () => {
    return floodPoints.filter(point => point.status === 'ativo').length;
  };

  const getHighRiskCount = () => {
    return floodPoints.filter(point => point.riskLevel === 'alto').length;
  };

  const reportFlood = async (report) => {
    const newReport = {
      id: Date.now().toString(),
      ...report,
      status: 'pendente',
      createdAt: new Date().toISOString(),
    };
    
    const result = await saveAlert(newReport);
    if (result.success) {
      setAlertHistory(prev => [newReport, ...prev].slice(0, 20));
    }
    return result;
  };

  const clearHistory = async () => {
    const result = await clearAlertHistory();
    if (result.success) {
      setAlertHistory([]);
    }
    return result;
  };

  const refreshData = async () => {
    setLoading(true);
    await loadData();
  };

  return (
    <FloodContext.Provider
      value={{
        floodPoints,
        weather,
        alertHistory,
        loading,
        selectedFilter,
        setSelectedFilter,
        getFilteredPoints,
        getActiveAlertsCount,
        getHighRiskCount,
        reportFlood,
        clearHistory,
        refreshData,
      }}
    >
      {children}
    </FloodContext.Provider>
  );
}

export function useFlood() {
  const context = useContext(FloodContext);
  if (!context) {
    throw new Error('useFlood deve ser usado dentro de FloodProvider');
  }
  return context;
}
