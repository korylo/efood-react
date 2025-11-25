// src/features/cart/cartSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [],
  total: 0,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      console.log('🛒 cartSlice - addToCart chamado:', action.payload);
      
      const existingItem = state.items.find(item => item.id === action.payload.id);
      
      if (existingItem) {
        existingItem.quantity += 1;
        console.log('📦 Item existente, quantidade aumentada:', existingItem.quantity);
      } else {
        state.items.push({ 
          id: action.payload.id,
          name: action.payload.name,
          price: action.payload.price,
          image: action.payload.image,
          quantity: 1 
        });
        console.log('🆕 Novo item adicionado ao carrinho');
      }
      
      // Calcular total
      state.total = state.items.reduce((total, item) => {
        return total + (Number(item.price) * item.quantity);
      }, 0);
      
      console.log('💰 Total atualizado:', state.total);
      console.log('📋 Itens no carrinho:', state.items);
    },
    
    removeFromCart: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
      state.total = state.items.reduce((total, item) => {
        return total + (Number(item.price) * item.quantity);
      }, 0);
    },
    
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const item = state.items.find(item => item.id === id);
      if (item) {
        item.quantity = quantity;
        state.total = state.items.reduce((total, item) => {
          return total + (Number(item.price) * item.quantity);
        }, 0);
      }
    },
    
    clearCart: (state) => {
      state.items = [];
      state.total = 0;
    },
  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;