// app/(tabs)/home.js

import { useEffect, useMemo, useState } from 'react'

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Image,
  ActivityIndicator,
  ScrollView,
  Modal,
} from 'react-native'

import Feather from '@expo/vector-icons/Feather'
import CarCard from '../../components/CarCard'

import { useRouter } from 'expo-router'

import { useAuth } from '../../context/AuthContext'
import { useCars } from '../../context/CarsContext'

export default function HomeScreen() {
  const router = useRouter()

  const {
    user,
    loading: authLoading,
    logout,
  } = useAuth()

  const {
    cars,
    selectedCars,
    loading: carsLoading,
    toggleCarSelection,
  } = useCars()

  // Categorias de tipo de veiculo
  const typeCategories = [
    'Todos',
    'Sedan',
    'SUV',
    'Hatch',
    'Pickup',
  ]

  // Secao atual (Destaques, 2026, Mais Vendidos)
  const [selectedSection, setSelectedSection] = useState('Destaques')

  // Categorias de tipo
  const [selectedCategory, setSelectedCategory] = useState('Todos')

  // Redireciona para login se nao tiver usuario logado
  useEffect(() => {
    if (!authLoading && !user) {
      router.replace('/')
    }
  }, [user, authLoading])

  // Loading global (autenticacao + carros)
  if (authLoading || carsLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator
          size="large"
          color="#06b6d4"
        />
      </View>
    )
  }

  // Filtra os carros baseado na secao e categoria
  const filteredCars = useMemo(() => {
    let result = cars

    // Filtro por seção
    if (selectedSection === 'Destaques') {
      result = result.filter(car => car.destaque === true)
    } else if (selectedSection === '2026') {
      result = result.filter(car => car.ano === '2026')
    } else if (selectedSection === 'Mais Vendidos') {
      result = result.filter(car => car.maisVendido === true)
    }

    // Filtro por categoria de tipo
    if (selectedCategory !== 'Todos') {
      result = result.filter(car => car.categoria === selectedCategory)
    }

    return result
  }, [cars, selectedSection, selectedCategory])

  // Seções disponíveis
  const sections = ['Destaques', '2026', 'Mais Vendidos']

  // Cards 
  const renderCarCard = ({ item }) => {
    const isSelected = selectedCars.find((c) => c.id === item.id)

    return (
      <CarCard
        car={item}
        isSelected={isSelected}
        onPress={() => toggleCarSelection(item)}
        showPrice={true}
      />
    )
  }

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>
            AutoSpec
          </Text>

          <Text style={styles.subtitle}>
            Ola, {user?.name}!
          </Text>
        </View>

        <TouchableOpacity
          style={styles.logoutButton}
          onPress={logout}
        >
          <Text style={styles.logoutText}>
            Sair
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
      >
        {/* SECOES (Destaques, 2026, Mais Vendidos) */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.sectionsContainer}
        >
          {sections.map((section) => {
            const active = selectedSection === section

            return (
              <TouchableOpacity
                key={section}
                activeOpacity={0.85}
                style={[
                  styles.sectionButton,
                  active && styles.sectionButtonActive,
                ]}
                onPress={() => {
                  setSelectedSection(section)
                  setSelectedCategory('Todos')
                }}
              >
                <Feather
                  name={
                    section === 'Destaques' ? 'star' :
                    section === '2026' ? 'calendar' : 'trending-up'
                  }
                  size={16}
                  color={active ? '#000' : '#888'}
                  style={{ marginRight: 6 }}
                />
                <Text
                  style={[
                    styles.sectionButtonText,
                    active && styles.sectionButtonTextActive,
                  ]}
                >
                  {section}
                </Text>
              </TouchableOpacity>
            )
          })}
        </ScrollView>

        <View style={styles.resultsHeader}>
          <Text style={styles.resultsTitle}>
            {selectedSection}
          </Text>

          <Text style={styles.resultsCount}>
            {filteredCars.length} veiculos
          </Text>
        </View>

        {/* CATEGORIAS DE TIPO */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesContainer}
        >
          {typeCategories.map((category) => {
            const active = selectedCategory === category

            return (
              <TouchableOpacity
                key={category}
                activeOpacity={0.85}
                style={[
                  styles.categoryButton,
                  active && styles.categoryButtonActive,
                ]}
                onPress={() => setSelectedCategory(category)}
              >
                <Text
                  style={[
                    styles.categoryButtonText,
                    active && styles.categoryButtonTextActive,
                  ]}
                >
                  {category}
                </Text>
              </TouchableOpacity>
            )
          })}
        </ScrollView>

        <FlatList
          data={filteredCars}
          keyExtractor={(item) => item.id}
          renderItem={renderCarCard}
          scrollEnabled={false}
          contentContainerStyle={styles.list}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Feather name="inbox" size={48} color="#333" />
              <Text style={styles.emptyText}>
                Nenhum veiculo encontrado
              </Text>
            </View>
          }
        />
      </ScrollView>

      {/* COMPARAR */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={[
            styles.compareButton,
            selectedCars.length < 2 && styles.compareButtonDisabled,
          ]}
          disabled={selectedCars.length < 2}
          onPress={() => router.push('/(tabs)/comparar')}
        >
          <Text style={styles.compareButtonText}>
            Comparar Veiculos ({selectedCars.length})
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  )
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

  sectionsContainer: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
    gap: 10,
  },

  sectionButton: {
    height: 48,
    paddingHorizontal: 20,
    backgroundColor: '#111',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#222',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },

  sectionButtonActive: {
    backgroundColor: '#06b6d4',
    borderColor: '#06b6d4',
  },

  sectionButtonText: {
    color: '#888',
    fontWeight: '600',
    fontSize: 14,
  },

  sectionButtonTextActive: {
    color: '#000',
  },

  resultsHeader: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  resultsTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },

  resultsCount: {
    color: '#777',
  },

  categoriesContainer: {
    paddingHorizontal: 20,
    paddingBottom: 18,
    gap: 10,
  },

  categoryButton: {
    height: 42,
    paddingHorizontal: 18,
    backgroundColor: '#111',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#222',
    justifyContent: 'center',
    alignItems: 'center',
  },

  categoryButtonActive: {
    backgroundColor: '#06b6d4',
    borderColor: '#06b6d4',
  },

  categoryButtonText: {
    color: '#888',
    fontWeight: '600',
  },

  categoryButtonTextActive: {
    color: '#000',
  },

  list: {
    paddingHorizontal: 20,
    paddingBottom: 120,
  },

  emptyState: {
    paddingVertical: 60,
    alignItems: 'center',
  },

  emptyText: {
    color: '#666',
    fontSize: 16,
    marginTop: 16,
  },

  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    backgroundColor: '#0d0d0d',
    borderTopWidth: 1,
    borderTopColor: '#1f1f1f',
  },

  compareButton: {
    backgroundColor: '#06b6d4',
    paddingVertical: 18,
    borderRadius: 18,
    alignItems: 'center',
  },

  compareButtonDisabled: {
    backgroundColor: '#333',
  },

  compareButtonText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 16,
  },
})
