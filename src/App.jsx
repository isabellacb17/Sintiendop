import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home/Home';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import IndexNino from './pages/IndexKids/IndexNino';
import IndexAdulto from './pages/IndexAdmin/IndexAdmin';
import NinoProfile from './pages/NinoProfile/NinoProfile';
import MundoEmojis from './pages/Emojis/MundoEmojis';
import DiarioMagico from './pages/Diary/DiarioMagico';
import Canta from './pages/Canta/Canta';
import ArteEmociones from './pages/Drawings/ArteEmociones';
import Memoria from './pages/Memoria/Memoria';
import Sensorial from './pages/Sensorial/Sensorial';
import AdminProfile from './pages/AdminProfile/AdminProfile';
import Reportes from './pages/Reports/reportes'; // ✅ Componente agregado
import AnalisisAvanzado from './pages/AnalisisAvanzado/AnalisisAvanzado'; 

// Context para manejar el estado de autenticación globalmente
export const AuthContext = React.createContext();

// Función auxiliar para verificar autenticación
export const getCurrentUser = () => {
  try {
    return JSON.parse(localStorage.getItem('currentUser') || '{}');
  } catch (error) {
    return {};
  }
};

// Función para cerrar sesión
export const logoutUser = () => {
  localStorage.removeItem('currentUser');
  localStorage.removeItem('rememberMe');
  // Limpiar cualquier otro dato de sesión
  sessionStorage.clear();
  return true;
};

// Hook personalizado para autenticación
export const useAuth = () => {
  const [currentUser, setCurrentUser] = React.useState(getCurrentUser());

  const login = (userData) => {
    const userSession = {
      ...userData,
      isLoggedIn: true,
      loginTime: new Date().toISOString()
    };
    localStorage.setItem('currentUser', JSON.stringify(userSession));
    setCurrentUser(userSession);
  };

  const logout = () => {
    logoutUser();
    setCurrentUser({});
  };

  const isAuthenticated = () => {
    return currentUser.isLoggedIn === true;
  };

  const hasRole = (role) => {
    return currentUser.role === role;
  };

  return {
    currentUser,
    login,
    logout,
    isAuthenticated,
    hasRole
  };
};

// Componente de protección de rutas
const ProtectedRoute = ({ children, requiredRole }) => {
  const { isAuthenticated, hasRole, currentUser } = useAuth();
  
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }
  
  if (requiredRole && !hasRole(requiredRole)) {
    // Redirigir al dashboard correspondiente según el rol
    if (hasRole('niño')) {
      return <Navigate to="/index-nino" replace />;
    } else if (hasRole('adulto')) {
      return <Navigate to="/index-adulto" replace />;
    }
    return <Navigate to="/" replace />;
  }
  
  return children;
};

// Componente para rutas públicas (solo usuarios NO logueados)
const PublicRoute = ({ children }) => {
  const { isAuthenticated, hasRole } = useAuth();
  
  if (isAuthenticated()) {
    // Redirigir según el rol del usuario
    if (hasRole('niño')) {
      return <Navigate to="/index-nino" replace />;
    } else if (hasRole('adulto')) {
      return <Navigate to="/index-adulto" replace />;
    }
    return <Navigate to="/" replace />;
  }
  
  return children;
};

function App() {
  const auth = useAuth();

  return (
    <AuthContext.Provider value={auth}>
      <Router>
        <div className="App">
          <Routes>
            {/* Ruta pública - Home */}
            <Route path="/" element={<Home />} />
            
            {/* Rutas públicas - Auth (SOLO para usuarios NO logueados) */}
            <Route 
              path="/login" 
              element={
                <PublicRoute>
                  <Login />
                </PublicRoute>
              } 
            />
             <Route 
              path="/analisis-avanzado" 
              element={
                <ProtectedRoute requiredRole="adulto">
                  <AnalisisAvanzado />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/register" 
              element={
                <PublicRoute>
                  <Register />
                </PublicRoute>
              } 
            />
            
            {/* Rutas protegidas para niños */}
            <Route 
              path="/index-nino" 
              element={
                <ProtectedRoute requiredRole="niño">
                  <IndexNino />
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/nino-profile" 
              element={
                <ProtectedRoute requiredRole="niño">
                  <NinoProfile />
                </ProtectedRoute>
              } 
            />
            
            {/* Rutas para actividades (solo niños) */}
            <Route 
              path="/actividad/dibujo" 
              element={
                <ProtectedRoute requiredRole="niño">
                  <ArteEmociones />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/actividad/diario" 
              element={
                <ProtectedRoute requiredRole="niño">
                  <DiarioMagico />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/actividad/canto" 
              element={
                <ProtectedRoute requiredRole="niño">
                  <Canta />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/actividad/memoria" 
              element={
                <ProtectedRoute requiredRole="niño">
                  <Memoria />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/actividad/sensorial" 
              element={
                <ProtectedRoute requiredRole="niño">
                  <Sensorial />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/actividad/emociones" 
              element={
                <ProtectedRoute requiredRole="niño">
                  <MundoEmojis />
                </ProtectedRoute>
              } 
            />
            
            {/* Rutas protegidas para adultos/psicólogos */}
            <Route 
              path="/index-adulto" 
              element={
                <ProtectedRoute requiredRole="adulto">
                  <IndexAdulto />
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/admin-profile" 
              element={
                <ProtectedRoute requiredRole="adulto">
                  <AdminProfile />
                </ProtectedRoute>
              } 
            />
            
            {/* ✅ RUTA DE REPORTES AGREGADA AQUÍ */}
            <Route 
              path="/reportes" 
              element={
                <ProtectedRoute requiredRole="adulto">
                  <Reportes />
                </ProtectedRoute>
              } 
            />
            
            {/* Rutas adicionales para adultos */}
            <Route 
              path="/pacientes" 
              element={
                <ProtectedRoute requiredRole="adulto">
                  <div className="page-container">
                    <h1>Gestión de Pacientes</h1>
                    <p>Página en desarrollo...</p>
                  </div>
                </ProtectedRoute>
              } 
            />
            
            {/* ❌ Esta ruta duplicada fue eliminada ya que ahora está arriba con el componente real */}
            
            <Route 
              path="/sesiones" 
              element={
                <ProtectedRoute requiredRole="adulto">
                  <div className="page-container">
                    <h1>Sesiones Programadas</h1>
                    <p>Página en desarrollo...</p>
                  </div>
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/configuracion" 
              element={
                <ProtectedRoute requiredRole="adulto">
                  <div className="page-container">
                    <h1>Configuración</h1>
                    <p>Página en desarrollo...</p>
                  </div>
                </ProtectedRoute>
              } 
            />
            
            {/* Ruta por defecto */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </Router>
    </AuthContext.Provider>
  );
}

export default App;