// app/comparar.js
// Tela de comparação de veículos

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  FlatList,
  TouchableOpacity,
  Modal,
} from "react-native";

import { useState, useMemo } from "react";

import Feather from "@expo/vector-icons/Feather";

import CarCard from "../../components/CarCard";

import { useCars } from "../../context/CarsContext";
import { specLabels } from "../../storage/carStorage";

function CustomSelect({
  label,
  value,
  placeholder,
  options,
  onSelect,
  disabled = false,
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Text style={styles.selectLabel}>{label}</Text>

      <TouchableOpacity
        style={[styles.selectButton, disabled && styles.selectButtonDisabled]}
        activeOpacity={0.85}
        onPress={() => {
          if (!disabled) {
            setOpen(true);
          }
        }}
      >
        <Text
          style={[
            styles.selectButtonText,
            disabled && styles.selectDisabledText,
            !value && styles.selectPlaceholder,
          ]}
        >
          {value || placeholder}
        </Text>

        <Feather name="chevron-down" size={20} color="#888" />
      </TouchableOpacity>

      <Modal visible={open} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{label}</Text>

              <TouchableOpacity onPress={() => setOpen(false)}>
                <Feather name="x" size={22} color="#fff" />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              {options.map((option) => (
                <TouchableOpacity
                  key={option}
                  style={styles.optionItem}
                  onPress={() => {
                    onSelect(option);
                    setOpen(false);
                  }}
                >
                  <Text style={styles.optionText}>{option}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </>
  );
}

export default function CompararScreen() {
  const { cars, selectedCars, toggleCarSelection, removeSelectedCar, addToHistory } = useCars();

  // UseState de seleção
  const [selectedBrand, setSelectedBrand] = useState("");
  const [selectedModel, setSelectedModel] = useState("");
  const [selectedYear, setSelectedYear] = useState("");

  // UseState para controlar a visualização da seção de comparação
  const [isComparing, setIsComparing] = useState(false);

  // MARCAS
  const brands = useMemo(() => {
    return [...new Set(cars.map((car) => car.marca))];
  }, [cars]);

  // MODELOS
  const models = useMemo(() => {
    return [
      ...new Set(
        cars
          .filter((car) => car.marca === selectedBrand)
          .map((car) => car.modelo),
      ),
    ];
  }, [cars, selectedBrand]);

  // ANOS
  const years = useMemo(() => {
    return [
      ...new Set(
        cars
          .filter(
            (car) =>
              car.marca === selectedBrand && car.modelo === selectedModel,
          )
          .map((car) => String(car.ano)),
      ),
    ];
  }, [cars, selectedBrand, selectedModel]);

  const hasSearch = selectedBrand && selectedModel && selectedYear;

  // RESULTADO DO FILTRO
  const filteredCars = hasSearch
    ? cars.filter(
        (car) =>
          car.marca === selectedBrand &&
          car.modelo === selectedModel &&
          String(car.ano) === selectedYear,
      )
    : [];

  // LIMITA A 3 CARROS
  const handleToggleCar = (car) => {
    const alreadySelected = selectedCars.some((c) => c.id === car.id);

    if (!alreadySelected && selectedCars.length >= 3) {
      return;
    }

    toggleCarSelection(car);
  };

  // CARD
  const renderCarCard = ({ item }) => (
    <CarCard
      car={item}
      onPress={() => handleToggleCar(item)}
      isSelected={selectedCars.some((car) => car.id === item.id)}
    />
  );

  // COMPARISON TITLE
  const comparisonTitle = selectedCars
    .map((car) => `${car.marca} ${car.modelo}`)
    .join(" vs ");

  // SPECS
  const getAllSpecKeys = () => {
    const keys = new Set();

    selectedCars.forEach((car) => {
      if (car.specs) {
        Object.keys(car.specs).forEach((key) => keys.add(key));
      }
    });

    return Array.from(keys);
  };

  const allSpecKeys = getAllSpecKeys();

  const categories = [
    {
      title: "Motor e Performance",
      keys: [
        "motor",
        "potencia",
        "torque",
        "combustivel",
        "velocidadeMaxima",
        "aceleracao0a100",
      ],
    },
    {
      title: "Transmissao",
      keys: ["transmissao", "tracao", "direcao"],
    },
    {
      title: "Freios e Suspensao",
      keys: [
        "freiosDianteiros",
        "freiosTraseiros",
        "suspensaoDianteira",
        "suspensaoTraseira",
      ],
    },
    {
      title: "Dimensoes",
      keys: [
        "comprimento",
        "largura",
        "altura",
        "entreEixos",
        "peso",
        "capacidadeTanque",
        "portaMalas",
      ],
    },
    {
      title: "Consumo",
      keys: ["consumoCidade", "consumoEstrada"],
    },
    {
      title: "Conforto e Tecnologia",
      keys: ["airbags", "arCondicionado", "multimidia", "conectividade"],
    },
  ];

  const standardKeys = categories.flatMap((c) => c.keys);

  const customKeys = allSpecKeys.filter((key) => !standardKeys.includes(key));

  const getSpecValue = (car, key) => {
    const value = car.specs?.[key];

    if (!value || value.trim() === "") {
      return "Nao disponivel";
    }

    return value;
  };

  const getSpecLabel = (key) => {
    return (
      specLabels[key] ||
      key.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
    );
  };

  const renderSpecRow = (key) => {
    return (
      <View style={styles.specRow} key={key}>
        <Text style={styles.specLabel}>{getSpecLabel(key)}</Text>

        <View style={styles.specValues}>
          {selectedCars.map((car) => {
            const value = getSpecValue(car, key);

            const isUnavailable = value === "Nao disponivel";

            return (
              <View style={styles.specValueCell} key={car.id}>
                <Text
                  style={[
                    styles.specValue,
                    isUnavailable && styles.specValueUnavailable,
                  ]}
                >
                  {value}
                </Text>
              </View>
            );
          })}
        </View>
      </View>
    );
  };

  return (
    <View style={styles.screen}>
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 140,
        }}
      >
        {!isComparing && (
          <>
            {/* BUSCA */}
            <View style={styles.searchContainer}>
              <Text style={styles.searchTitle}>Comparar Veículos</Text>

              <CustomSelect
                label="Marca"
                placeholder="Selecione uma marca"
                value={selectedBrand}
                options={brands}
                onSelect={(value) => {
                  setSelectedBrand(value);
                  setSelectedModel("");
                  setSelectedYear("");
                }}
              />

              <CustomSelect
                label="Modelo"
                placeholder="Selecione um modelo"
                value={selectedModel}
                options={models}
                onSelect={(value) => {
                  setSelectedModel(value);
                  setSelectedYear("");
                }}
                disabled={!selectedBrand}
              />

              <CustomSelect
                label="Ano"
                placeholder="Selecione um ano"
                value={selectedYear}
                options={years}
                onSelect={setSelectedYear}
                disabled={!selectedModel}
              />
            </View>

            {/* CARRINHO (CARROS SELECIONADOS) */}
            <View style={styles.selectedSection}>
              <View style={styles.selectedHeader}>
                <Text style={styles.selectedTitle}>Selecionados</Text>

                <Text style={styles.selectedCount}>
                  {selectedCars.length}
                  /3
                </Text>
              </View>

              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <View style={styles.selectedCarsRow}>
                  {[0, 1, 2].map((slot) => {
                    const car = selectedCars[slot];

                    if (!car) {
                      return (
                        <View key={slot} style={styles.emptySlot}>
                          <Feather name="plus" size={28} color="#333" />

                          <Text style={styles.emptySlotText}>
                            Selecione um carro
                          </Text>
                        </View>
                      );
                    }

                    return (
                      <View key={slot} style={styles.selectedCarCard}>
                        <TouchableOpacity
                          style={styles.removeButton}
                          onPress={() => removeSelectedCar(car.id)}
                        >
                          <Feather name="x" size={16} color="#fff" />
                        </TouchableOpacity>

                        <Text style={styles.selectedBrandMini}>
                          {car.marca}
                        </Text>

                        <Text style={styles.selectedModelMini}>
                          {car.modelo}
                        </Text>

                        <Text style={styles.selectedVersionMini}>
                          {car.ano}
                        </Text>
                      </View>
                    );
                  })}
                </View>
              </ScrollView>

              {selectedCars.length >= 2 && (
                <TouchableOpacity
                  style={styles.compareButton}
                  activeOpacity={0.85}
                  onPress={() => {
                    setIsComparing(true)
                    addToHistory(selectedCars)
                  }
                  }
                >
                  <Text style={styles.compareButtonText}>
                    Comparar {selectedCars.length} veículos
                  </Text>
                </TouchableOpacity>
              )}
            </View>

            {/* RESULTADOS */}
            <View style={styles.resultsHeader}>
              <Text style={styles.resultsTitle}>Resultado da busca</Text>

              <Text style={styles.resultsCount}>
                {filteredCars.length} resultados
              </Text>
            </View>

            <FlatList
              data={filteredCars}
              keyExtractor={(item) => item.id}
              renderItem={renderCarCard}
              scrollEnabled={false}
              contentContainerStyle={styles.list}
              ListEmptyComponent={
                <View style={styles.emptyState}>
                  <Text style={styles.emptyText}>
                    {hasSearch
                      ? "Nenhum veículo encontrado"
                      : "Os resultados serão exibidos aqui"}
                  </Text>
                </View>
              }
            />
          </>
        )}

        {isComparing && (
          <ScrollView>
            {/* COMPARAÇÃO */}
            {selectedCars.length >= 2 && (
              <>
                <View style={styles.comparisonTop}>
                  <Text style={styles.comparisonTitle}>{comparisonTitle}</Text>

                  <TouchableOpacity
                    style={styles.backButton}
                    activeOpacity={0.85}
                    onPress={() => setIsComparing(false)}
                  >
                    <Feather name="arrow-left" size={18} color="#000" />

                    <Text style={styles.backButtonText}>Voltar para busca</Text>
                  </TouchableOpacity>
                </View>

                <View style={styles.header}>
                  {selectedCars.map((car) => (
                    <View style={styles.carHeader} key={car.id}>
                      <Text style={styles.carBrand}>{car.marca}</Text>

                      <Text style={styles.carModel}>{car.modelo}</Text>

                      <Text style={styles.carVersion}>{car.versao}</Text>
                    </View>
                  ))}
                </View>

                {categories.map((category) => {
                  const relevantKeys = category.keys.filter((key) =>
                    selectedCars.some((car) => car.specs?.[key]),
                  );

                  if (relevantKeys.length === 0) return null;

                  return (
                    <View style={styles.category} key={category.title}>
                      <Text style={styles.categoryTitle}>{category.title}</Text>

                      {relevantKeys.map(renderSpecRow)}
                    </View>
                  );
                })}

                {customKeys.length > 0 && (
                  <View style={styles.category}>
                    <Text style={styles.categoryTitle}>Outros Atributos</Text>

                    {customKeys.map(renderSpecRow)}
                  </View>
                )}
              </>
            )}
          </ScrollView>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#050505",
  },

  container: {
    flex: 1,
    backgroundColor: "#050505",
  },

  searchContainer: {
    padding: 20,
    backgroundColor: "#050505",
  },

  searchTitle: {
    paddingTop: 30,
    color: "#fff",
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 24,
  },

  selectLabel: {
    color: "#888",
    marginBottom: 10,
    marginTop: 10,
    fontWeight: "600",
  },

  selectButton: {
    height: 58,
    backgroundColor: "#111",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#222",
    paddingHorizontal: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  selectButtonText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "600",
  },

  selectPlaceholder: {
    color: "#666",
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.7)",
    justifyContent: "center",
    padding: 20,
  },

  modalContent: {
    backgroundColor: "#111",
    borderRadius: 24,
    padding: 20,
    maxHeight: "70%",
    borderWidth: 1,
    borderColor: "#222",
  },

  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },

  modalTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },

  optionItem: {
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: "#1f1f1f",
  },

  optionText: {
    color: "#fff",
    fontSize: 16,
  },

  selectedSection: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },

  selectedHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 14,
  },

  selectedTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },

  selectedCount: {
    color: "#06b6d4",
    fontWeight: "700",
  },

  selectedCarsRow: {
    flexDirection: "row",
  },

  selectedCarCard: {
    width: 150,
    backgroundColor: "#111",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#222",
    padding: 16,
    marginRight: 14,
  },

  removeButton: {
    position: "absolute",
    top: 10,
    right: 10,
    zIndex: 10,
  },

  selectedBrandMini: {
    color: "#06b6d4",
    fontSize: 12,
    fontWeight: "700",
  },

  selectedModelMini: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 6,
  },

  selectedVersionMini: {
    color: "#777",
    marginTop: 4,
  },

  emptySlot: {
    width: 150,
    height: 120,
    borderRadius: 18,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: "#222",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
    backgroundColor: "#0d0d0d",
  },

  emptySlotText: {
    color: "#444",
    marginTop: 10,
    textAlign: "center",
    paddingHorizontal: 10,
  },

  selectButtonDisabled: {
    opacity: 0.45,
  },

  selectDisabledText: {
    color: "#555",
  },

  compareButton: {
    marginTop: 18,
    backgroundColor: "#06b6d4",
    paddingVertical: 18,
    borderRadius: 18,
    alignItems: "center",
  },

  compareButtonText: {
    color: "#000",
    fontWeight: "bold",
    fontSize: 16,
  },

  resultsHeader: {
    paddingHorizontal: 20,
    marginBottom: 14,
    flexDirection: "row",
    justifyContent: "space-between",
  },

  resultsTitle: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
  },

  resultsCount: {
    color: "#777",
  },

  list: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },

  emptyState: {
    paddingVertical: 40,
    alignItems: "center",
  },

  emptyText: {
    color: "#666",
  },

  header: {
    flexDirection: "row",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#222",
    backgroundColor: "#111",
  },

  carHeader: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: 4,
  },

  carBrand: {
    fontSize: 10,
    color: "#06b6d4",
    fontWeight: "600",
  },

  carModel: {
    fontSize: 14,
    color: "#fff",
    fontWeight: "bold",
    textAlign: "center",
  },

  carVersion: {
    fontSize: 10,
    color: "#888",
    textAlign: "center",
  },

  category: {
    marginTop: 16,
    marginHorizontal: 16,
    backgroundColor: "#111",
    borderRadius: 12,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#222",
  },

  categoryTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#06b6d4",
    padding: 12,
    backgroundColor: "#0a1a1f",
    borderBottomWidth: 1,
    borderBottomColor: "#222",
  },

  specRow: {
    borderBottomWidth: 1,
    borderBottomColor: "#1a1a1a",
  },

  specLabel: {
    fontSize: 12,
    color: "#888",
    padding: 10,
    paddingBottom: 4,
    backgroundColor: "#0f0f0f",
  },

  specValues: {
    flexDirection: "row",
  },

  specValueCell: {
    flex: 1,
    padding: 10,
    paddingTop: 4,
    alignItems: "center",
    borderLeftWidth: 1,
    borderLeftColor: "#1a1a1a",
  },

  specValue: {
    fontSize: 13,
    color: "#fff",
    textAlign: "center",
  },

  specValueUnavailable: {
    color: "#555",
    fontStyle: "italic",
  },
  comparisonTop: {
    paddingTop: 40,
    paddingHorizontal: 20,
    paddingBottom: 20,
    backgroundColor: "#0d0d0d",
    borderBottomWidth: 1,
    borderBottomColor: "#1f1f1f",
  },

  comparisonTitle: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "bold",
    lineHeight: 36,
    marginBottom: 18,
  },

  backButton: {
    height: 52,
    backgroundColor: "#06b6d4",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },

  backButtonText: {
    color: "#000",
    fontWeight: "bold",
    fontSize: 15,
    marginLeft: 8,
  },
});
