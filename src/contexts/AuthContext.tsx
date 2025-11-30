import { createContext, useContext, useState, ReactNode, useEffect } from 'react';

type User = {
  id: string;
  name: string;
  email: string;
  dob: string;
  citizenship: string;
};

type AuthContextType = {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (
    name: string,
    email: string,
    password: string,
    dob: string,
    citizenship: string
  ) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Check for existing session on load
  useEffect(() => {
    const storedUser = localStorage.getItem("mockmate_user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
      setIsAuthenticated(true);
    }
  }, []);

  const login = async (email: string, password: string) => {
    // Demo login
    const mockUser = {
      id: "1",
      name: "Haris Ahmed",
      email: email,
      dob: "2000-01-01",
      citizenship: "Pakistan",
    };

    setUser(mockUser);
    setIsAuthenticated(true);
    localStorage.setItem("mockmate_user", JSON.stringify(mockUser));
  };

  const signup = async (
    name: string,
    email: string,
    password: string,
    dob: string,
    citizenship: string
  ) => {
    // Demo signup
    const mockUser = {
      id: "1",
      name,
      email,
      dob,
      citizenship,
    };

    setUser(mockUser);
    setIsAuthenticated(true);
    localStorage.setItem("mockmate_user", JSON.stringify(mockUser));
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem("mockmate_user");
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
