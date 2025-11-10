import React, { createContext, useReducer, useEffect } from 'react';

const CartContext = createContext();

function reducer(state, action) {
  switch (action.type) {
    case 'INIT':
      return action.payload;
    case 'ADD': {
      const existing = state.items.find(i => i.product === action.payload.product);
      let items;
      if (existing) {
        items = state.items.map(i => i.product === existing.product ? { ...i, qty: i.qty + action.payload.qty } : i);
      } else {
        items = [...state.items, action.payload];
      }
      return { ...state, items };
    }
    case 'REMOVE':
      return { ...state, items: state.items.filter(i => i.product !== action.payload) };
    case 'CLEAR':
      return { items: [] };
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, { items: [] });

  useEffect(() => {
    const s = localStorage.getItem('diligent_cart');
    if (s) dispatch({ type: 'INIT', payload: JSON.parse(s) });
  }, []);

  useEffect(() => {
    localStorage.setItem('diligent_cart', JSON.stringify(state));
  }, [state]);

  return <CartContext.Provider value={{ state, dispatch }}>{children}</CartContext.Provider>;
}

export default CartContext;
