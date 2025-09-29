
import React, { createContext, useReducer, useContext, useEffect, type ReactNode } from 'react';
import { type AppState, type Action } from '../types';
import { INITIAL_STATE } from '../constants';

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<Action>;
} | undefined>(undefined);

const appReducer = (state: AppState, action: Action): AppState => {
  switch (action.type) {
    case 'ADD_TRANSACTION':
      return { ...state, transactions: [action.payload, ...state.transactions] };
    case 'ADD_LOAN':
      return { ...state, loans: [...state.loans, action.payload] };
    case 'ADD_SAVING':
      return { ...state, savings: [...state.savings, action.payload] };
    case 'UPDATE_LOAN':
        return { ...state, loans: state.loans.map(l => l.id === action.payload.id ? action.payload : l) };
    case 'UPDATE_SAVING':
        return { ...state, savings: state.savings.map(s => s.id === action.payload.id ? action.payload : s) };
    default:
      return state;
  }
};

const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, INITIAL_STATE, (initial) => {
    try {
      const storedData = localStorage.getItem('finanztorState');
      return storedData ? JSON.parse(storedData) : initial;
    } catch (error) {
      console.error("Could not parse localStorage data", error);
      return initial;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('finanztorState', JSON.stringify(state));
    } catch (error) {
      console.error("Could not save to localStorage", error);
    }
  }, [state]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

const useData = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

export { DataProvider, useData };
