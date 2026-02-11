// Web-compatible storage using localStorage as fallback
const isWeb = typeof window !== 'undefined' && window.localStorage;

const webStorage = {
  getItem: async (key) => {
    try {
      return localStorage.getItem(key);
    } catch (error) {
      console.error('Error getting item from localStorage:', error);
      return null;
    }
  },
  setItem: async (key, value) => {
    try {
      localStorage.setItem(key, value);
    } catch (error) {
      console.error('Error setting item to localStorage:', error);
    }
  },
  removeItem: async (key) => {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error('Error removing item from localStorage:', error);
    }
  },
};

// Try to use AsyncStorage, fall back to localStorage for web
const storage = isWeb ? webStorage : require('@react-native-async-storage/async-storage');

const getStorage = async () => {
  if (isWeb) {
    return webStorage;
  }
  return storage;
};

const CART_KEY = '@cart';
const USER_KEY = '@user';
const AUTH_KEY = '@auth';

export const cartStorage = {
  getCart: async () => {
    try {
      const s = await getStorage();
      const cart = await s.getItem(CART_KEY);
      return cart ? JSON.parse(cart) : [];
    } catch (error) {
      console.error('Error getting cart:', error);
      return [];
    }
  },

  saveCart: async (cart) => {
    try {
      const s = await getStorage();
      await s.setItem(CART_KEY, JSON.stringify(cart));
    } catch (error) {
      console.error('Error saving cart:', error);
    }
  },

  addToCart: async (product) => {
    try {
      const cart = await cartStorage.getCart();
      const existingItem = cart.find((item) => item.id === product.id);

      if (existingItem) {
        const updatedCart = cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
        await cartStorage.saveCart(updatedCart);
        return updatedCart;
      } else {
        const updatedCart = [...cart, { ...product, quantity: 1 }];
        await cartStorage.saveCart(updatedCart);
        return updatedCart;
      }
    } catch (error) {
      console.error('Error adding to cart:', error);
      return [];
    }
  },

  removeFromCart: async (productId) => {
    try {
      const cart = await cartStorage.getCart();
      const updatedCart = cart.filter((item) => item.id !== productId);
      await cartStorage.saveCart(updatedCart);
      return updatedCart;
    } catch (error) {
      console.error('Error removing from cart:', error);
      return [];
    }
  },

  updateQuantity: async (productId, quantity) => {
    try {
      const cart = await cartStorage.getCart();
      const updatedCart = cart.map((item) =>
        item.id === productId ? { ...item, quantity } : item
      );
      await cartStorage.saveCart(updatedCart);
      return updatedCart;
    } catch (error) {
      console.error('Error updating quantity:', error);
      return [];
    }
  },

  clearCart: async () => {
    try {
      const s = await getStorage();
      await s.removeItem(CART_KEY);
    } catch (error) {
      console.error('Error clearing cart:', error);
    }
  },
};

export const userStorage = {
  getUser: async () => {
    try {
      const s = await getStorage();
      const user = await s.getItem(USER_KEY);
      return user ? JSON.parse(user) : null;
    } catch (error) {
      console.error('Error getting user:', error);
      return null;
    }
  },

  saveUser: async (user) => {
    try {
      const s = await getStorage();
      await s.setItem(USER_KEY, JSON.stringify(user));
    } catch (error) {
      console.error('Error saving user:', error);
    }
  },

  clearUser: async () => {
    try {
      const s = await getStorage();
      await s.removeItem(USER_KEY);
      await s.removeItem(AUTH_KEY);
    } catch (error) {
      console.error('Error clearing user:', error);
    }
  },
};

export const authStorage = {
  getToken: async () => {
    try {
      const s = await getStorage();
      return await s.getItem(AUTH_KEY);
    } catch (error) {
      console.error('Error getting token:', error);
      return null;
    }
  },

  saveToken: async (token) => {
    try {
      const s = await getStorage();
      await s.setItem(AUTH_KEY, token);
    } catch (error) {
      console.error('Error saving token:', error);
    }
  },

  clearAuth: async () => {
    try {
      const s = await getStorage();
      await s.removeItem(AUTH_KEY);
    } catch (error) {
      console.error('Error clearing auth:', error);
    }
  },
};
