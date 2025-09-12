import { useState, useEffect } from 'react';
import { mockUsers, User, STORAGE_KEYS, saveToStorage, getFromStorage } from '@/data/mockData';

export const useAuth = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for existing session
    const savedUser = getFromStorage(STORAGE_KEYS.CURRENT_USER);
    if (savedUser) {
      setCurrentUser(savedUser);
    }
    setIsLoading(false);
  }, []);

  const login = (identifier: string, password: string, role: string): Promise<User | null> => {
    return new Promise((resolve) => {
      // Simulate API call delay
      setTimeout(() => {
        let user: User | undefined;
        
        if (role === 'patient') {
          // For patients, identifier is ABHA ID
          user = mockUsers.find(u => 
            u.role === 'patient' && 
            u.abhaId === identifier && 
            u.passwordHash === password
          );
        } else {
          // For other roles, identifier is email
          user = mockUsers.find(u => 
            u.role === role && 
            u.email === identifier && 
            u.passwordHash === password
          );
        }

        if (user) {
          setCurrentUser(user);
          saveToStorage(STORAGE_KEYS.CURRENT_USER, user);
          resolve(user);
        } else {
          resolve(null);
        }
      }, 1000);
    });
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  };

  return {
    currentUser,
    isLoading,
    login,
    logout,
    isAuthenticated: !!currentUser
  };
};