import React, { createContext, useContext, useState, ReactNode } from 'react';

type UserData = {
  name: string;
  email: string;
  avatar: string;
  streak: number;
  points: number;
  isLoggedIn: boolean;
};

interface AppContextProps {
  user: UserData;
  login: () => void;
  logout: () => void;
  addPoints: (points: number) => void;
  incrementStreak: () => void;
}

const defaultUser: UserData = {
  name: "Mia",
  email: "mia@example.com",
  avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d",
  streak: 3,
  points: 1250,
  isLoggedIn: false,
};

const AppContext = createContext<AppContextProps | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserData>(defaultUser);

  const login = () => setUser(prev => ({ ...prev, isLoggedIn: true }));
  const logout = () => setUser(prev => ({ ...prev, isLoggedIn: false }));
  const addPoints = (points: number) => setUser(prev => ({ ...prev, points: prev.points + points }));
  const incrementStreak = () => setUser(prev => ({ ...prev, streak: prev.streak + 1 }));

  return (
    <AppContext.Provider value={{ user, login, logout, addPoints, incrementStreak }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useAppContext must be used within AppProvider");
  return context;
}
