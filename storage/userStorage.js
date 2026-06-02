// storage/userStorage.js
// Storage para usuarios do FloodVision

import AsyncStorage from '@react-native-async-storage/async-storage';

const USERS_KEY = '@floodvision_users';

export const getUsers = async () => {
  try {
    const data = await AsyncStorage.getItem(USERS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Erro ao buscar usuarios:', error);
    return [];
  }
};

export const saveUser = async (user) => {
  try {
    const users = await getUsers();
    const exists = users.find(u => u.email === user.email);
    if (exists) {
      return { success: false, message: 'Email ja cadastrado' };
    }
    users.push(user);
    await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));
    return { success: true };
  } catch (error) {
    console.error('Erro ao salvar usuario:', error);
    return { success: false, message: 'Erro ao salvar' };
  }
};

export const validateUser = async (email, password) => {
  try {
    const users = await getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    return user || null;
  } catch (error) {
    console.error('Erro ao validar usuario:', error);
    return null;
  }
};
