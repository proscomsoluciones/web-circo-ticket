"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

interface Usuario {
  id: string;
  nombre: string;
  email: string;
  rut: string;
}

interface Ticket {
  id: string;
  orderId: string;
  ticketNumber: number;
  totalTickets: number;
  locationName: string;
  city: string;
  address: string;
  date: string;
  time: string;
  sectionName: string;
  sectionColor: string;
  holderName: string;
  purchaseDate: string;
}

interface AuthContextType {
  usuario: Usuario | null;
  compras: Ticket[];
  login: (email: string, pass: string) => boolean;
  registro: (nombre: string, email: string, rut: string, pass: string) => boolean;
  logout: () => void;
  agregarCompra: (tickets: Ticket[]) => void;
  actualizarUsuario: (datos: Partial<Usuario>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [compras, setCompras] = useState<Ticket[]>([]);

  useEffect(() => {
    const sesionGuardada = localStorage.getItem('hielo_sesion');
    if (sesionGuardada) {
      setUsuario(JSON.parse(sesionGuardada));
    }

    const comprasGuardadas = localStorage.getItem('hielo_compras');
    if (comprasGuardadas) {
      setCompras(JSON.parse(comprasGuardadas));
    }
  }, []);

  const login = (email: string, pass: string) => {
    const usuariosRegistrados = JSON.parse(localStorage.getItem('hielo_usuarios') || '[]');
    const user = usuariosRegistrados.find((u: any) => u.email === email && u.pass === pass);
    
    if (user) {
      const { pass: _, ...userData } = user;
      setUsuario(userData);
      localStorage.setItem('hielo_sesion', JSON.stringify(userData));
      return true;
    }
    
    if (email === 'demo@estrellas.cl') {
      const demoUser = { id: '1', nombre: 'Usuario Demo', email: 'demo@estrellas.cl', rut: '12.345.678-9' };
      setUsuario(demoUser);
      localStorage.setItem('hielo_sesion', JSON.stringify(demoUser));
      return true;
    }
    
    return false;
  };

  const registro = (nombre: string, email: string, rut: string, pass: string) => {
    const usuarios = JSON.parse(localStorage.getItem('hielo_usuarios') || '[]');
    if (usuarios.find((u: any) => u.email === email)) return false;

    const nuevoUsuario = { id: Math.random().toString(36).substr(2, 9), nombre, email, rut, pass };
    localStorage.setItem('hielo_usuarios', JSON.stringify([...usuarios, nuevoUsuario]));
    return true;
  };

  const logout = () => {
    setUsuario(null);
    localStorage.removeItem('hielo_sesion');
  };

  const agregarCompra = (nuevosTickets: Ticket[]) => {
    const actualizadas = [...nuevosTickets, ...compras];
    setCompras(actualizadas);
    localStorage.setItem('hielo_compras', JSON.stringify(actualizadas));
  };

  const actualizarUsuario = (datos: Partial<Usuario>) => {
    if (usuario) {
      const actualizado = { ...usuario, ...datos };
      setUsuario(actualizado);
      localStorage.setItem('hielo_sesion', JSON.stringify(actualizado));
      
      const usuarios = JSON.parse(localStorage.getItem('hielo_usuarios') || '[]');
      const index = usuarios.findIndex((u: any) => u.id === usuario.id);
      if (index !== -1) {
        usuarios[index] = { ...usuarios[index], ...datos };
        localStorage.setItem('hielo_usuarios', JSON.stringify(usuarios));
      }
    }
  };

  return (
    <AuthContext.Provider value={{ usuario, compras, login, registro, logout, agregarCompra, actualizarUsuario }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth debe ser usado dentro de un AuthProvider');
  }
  return context;
};
