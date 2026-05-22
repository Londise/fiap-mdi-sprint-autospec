// context/CarsContext.js
// Estado global de carros

import { createContext, useContext, useState, useEffect } from 'react';
import { 
  getCars, 
  saveCar, 
  deleteCar, 
  getComparisonHistory, 
  saveComparison, 
  clearComparisonHistory 
} from '../storage/carStorage';

const CarsContext = createContext({});

export function CarsProvider({ children }) {
  const [cars, setCars] = useState([]);
  const [selectedCars, setSelectedCars] = useState([]);
  const [comparisonHistory, setComparisonHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCars();
    loadComparisonHistory();
  }, []);

  const loadCars = async () => {
    try {

      const storedCars = await getCars();

      console.log('CARS:', storedCars);

      setCars(storedCars);

    } catch (error) {

      console.error(
        'Erro ao carregar carros:',
        error
      );

    } finally {

      setLoading(false);

    }
  };

  const loadComparisonHistory = async () => {
    try {
      const history = await getComparisonHistory();
      setComparisonHistory(history);
    } catch (error) {
      console.error('Erro ao carregar historico:', error);
    }
  };

  const addCar = async (car) => {
    const result = await saveCar(car);
    if (result.success) {
      setCars(prev => [...prev, result.car]);
    }
    return result;
  };

  const removeCar = async (id) => {
    const result = await deleteCar(id);
    if (result.success) {
      setCars(prev => prev.filter(c => c.id !== id));
      setSelectedCars(prev => prev.filter(c => c.id !== id));
    }
    return result;
  };

  const toggleCarSelection = (car) => {
    setSelectedCars(prev => {
      const isSelected = prev.find(c => c.id === car.id);
      if (isSelected) {
        return prev.filter(c => c.id !== car.id);
      }
      if (prev.length >= 3) {
        return prev;
      }
      return [...prev, car];
    });
  };

  const removeSelectedCar = (id) => {
    setSelectedCars(prev =>
      prev.filter(car => car.id !== id)
    );
  };

  const clearSelection = () => {
    setSelectedCars([]);
  };

  // Historico de comparacoes
  const addToHistory = async (carsToCompare) => {
    const result = await saveComparison(carsToCompare);
    if (result.success) {
      setComparisonHistory(prev => [result.comparison, ...prev].slice(0, 10));
    }
    return result;
  };

  const clearHistory = async () => {
    const result = await clearComparisonHistory();
    if (result.success) {
      setComparisonHistory([]);
    }
    return result;
  };

  return (
    <CarsContext.Provider
      value={{
        cars,
        selectedCars,
        comparisonHistory,
        loading,
        addCar,
        removeCar,
        toggleCarSelection,
        removeSelectedCar,
        clearSelection,
        refreshCars: loadCars,
        addToHistory,
        clearHistory,
        refreshHistory: loadComparisonHistory,
      }}
    >
      {children}
    </CarsContext.Provider>
  );
}

export function useCars() {
  const context = useContext(CarsContext);
  if (!context) {
    throw new Error('useCars deve ser usado dentro de CarsProvider');
  }
  return context;
}
