import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  username: string;
  password: string;
}

interface AuthContextType {
  isAuthenticated: boolean;
  user: User | null;
  login: (username: string, password: string) => boolean;
  logout: () => void;
  changePassword: (oldPassword: string, newPassword: string) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  // Sayfa yüklendiğinde oturum kontrolü
  useEffect(() => {
    const savedAuth = localStorage.getItem('adminAuth');
    const savedUser = localStorage.getItem('adminUser');

    if (savedAuth === 'true' && savedUser) {
      setIsAuthenticated(true);
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = (username: string, password: string): boolean => {
    // localStorage'dan kullanıcı bilgilerini al veya default kullan
    const storedUser = localStorage.getItem('adminCredentials');
    const credentials: User = storedUser
      ? JSON.parse(storedUser)
      : { username: 'admin', password: 'admin1234' };

    // İlk çalıştırmada default credentials'ı kaydet
    if (!storedUser) {
      localStorage.setItem('adminCredentials', JSON.stringify(credentials));
    }

    if (username === credentials.username && password === credentials.password) {
      const userData: User = { username, password };
      setIsAuthenticated(true);
      setUser(userData);
      localStorage.setItem('adminAuth', 'true');
      localStorage.setItem('adminUser', JSON.stringify(userData));
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
    localStorage.removeItem('adminAuth');
    localStorage.removeItem('adminUser');
  };

  const changePassword = (oldPassword: string, newPassword: string): boolean => {
    const storedUser = localStorage.getItem('adminCredentials');
    if (!storedUser) return false;

    const credentials: User = JSON.parse(storedUser);

    if (credentials.password === oldPassword) {
      credentials.password = newPassword;
      localStorage.setItem('adminCredentials', JSON.stringify(credentials));

      // Mevcut oturumu güncelle
      if (user) {
        const updatedUser = { ...user, password: newPassword };
        setUser(updatedUser);
        localStorage.setItem('adminUser', JSON.stringify(updatedUser));
      }
      return true;
    }
    return false;
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, logout, changePassword }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
