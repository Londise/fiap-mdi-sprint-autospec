// components/CarCard.js
// Componente de card de carro

import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import Feather from '@expo/vector-icons/Feather';

export default function CarCard({ car, isSelected, onPress, showPrice = false }) {
  return (
    <TouchableOpacity
      style={[styles.card, isSelected && styles.cardSelected]}
      activeOpacity={0.85}
      onPress={onPress}
    >
      <View style={styles.imageContainer}>
        {car.imagem ? (
          <Image source={{ uri: car.imagem }} style={styles.image} />
        ) : (
          <View style={styles.imagePlaceholder}>
            <Feather name="image" size={32} color="#666" />
          </View>
        )}

        {isSelected && (
          <View style={styles.selectedBadge}>
            <Feather name="check" size={16} color="#000" />
          </View>
        )}
      </View>

      <View style={styles.info}>
        <Text style={styles.brand}>{car.marca}</Text>
        <Text style={styles.model}>{car.modelo}</Text>
        <Text style={styles.version}>{car.versao}</Text>
        <Text style={styles.year}>{car.ano}</Text>

        {showPrice && car.preco && (
          <View style={styles.priceContainer}>
            <Text style={styles.priceLabel}>A partir de</Text>
            <Text style={styles.price}>{car.preco}</Text>
          </View>
        )}
      </View>

      <View style={styles.selectIndicator}>
        <View style={[styles.checkbox, isSelected && styles.checkboxSelected]}>
          {isSelected && <Feather name="check" size={14} color="#000" />}
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#111',
    borderRadius: 16,
    marginBottom: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#222',
  },

  cardSelected: {
    borderColor: '#06b6d4',
    backgroundColor: '#0a1a1f',
  },

  imageContainer: {
    width: 100,
    height: 100,
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
  },

  image: {
    width: '100%',
    height: '100%',
    backgroundColor: '#222',
  },

  imagePlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: '#222',
    justifyContent: 'center',
    alignItems: 'center',
  },

  selectedBadge: {
    position: 'absolute',
    top: 6,
    right: 6,
    backgroundColor: '#06b6d4',
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  info: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },

  brand: {
    color: '#06b6d4',
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },

  model: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 2,
  },

  version: {
    color: '#888',
    fontSize: 12,
    marginTop: 2,
  },

  year: {
    color: '#666',
    fontSize: 11,
    marginTop: 2,
  },

  priceContainer: {
    marginTop: 8,
  },

  priceLabel: {
    color: '#666',
    fontSize: 10,
    textTransform: 'uppercase',
  },

  price: {
    color: '#22c55e',
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 2,
  },

  selectIndicator: {
    justifyContent: 'center',
    paddingLeft: 8,
  },

  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#333',
    justifyContent: 'center',
    alignItems: 'center',
  },

  checkboxSelected: {
    backgroundColor: '#06b6d4',
    borderColor: '#06b6d4',
  },
});
