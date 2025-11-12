import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth, logoutUser } from '../../App';
import './IndexAdmin.css';

const PsychologistDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [recentChildren, setRecentChildren] = useState([]);
  const [upcomingSessions, setUpcomingSessions] = useState([]);
  const [stats, setStats] = useState({});
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  
  const navigate = useNavigate();
  const profileMenuRef = useRef(null);
  const { logout, currentUser } = useAuth();

  // Cerrar menú cuando se hace clic fuera de él
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target)) {
        setShowProfileMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Función para manejar el clic en "Perfil"
  const handleProfileClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setShowProfileMenu(false);
    navigate('/admin-profile');
  };

  // Función elegante para cerrar sesión
  const handleLogout = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (isLoggingOut) return;
    
    setIsLoggingOut(true);
    setShowProfileMenu(false);

    try {
      // Animación de transición suave
      document.body.style.opacity = '0.9';
      document.body.style.transition = 'opacity 0.5s ease';
      
      // Esperar un poco para la animación
      await new Promise(resolve => setTimeout(resolve, 300));
      
      // Ejecutar logout
      logout();
      logoutUser();
      
      // Redirigir al home con estado de éxito
      navigate('/', { 
        replace: true,
        state: { 
          logoutSuccess: true,
          message: 'Sesión cerrada correctamente'
        }
      });
      
    } catch (error) {
      console.error('Error durante el logout:', error);
      // Fallback: redirigir de todas formas
      logout();
      navigate('/', { replace: true });
    } finally {
      document.body.style.opacity = '1';
      setIsLoggingOut(false);
    }
  };

  const toggleProfileMenu = (e) => {
    e.stopPropagation();
    setShowProfileMenu(!showProfileMenu);
  };

  // Función para manejar clic en acciones rápidas
  const handleQuickAction = (path) => {
    navigate(path);
  };

  useEffect(() => {
    // Simular carga de datos
    const loadData = () => {
      setRecentChildren([
        {
          id: 1,
          name: 'Ana García',
          age: 8,
          avatar: '👧',
          lastSession: '2024-01-15',
          progress: 75,
          emotion: '😊'
        },
        {
          id: 2,
          name: 'Carlos López',
          age: 7,
          avatar: '👦',
          lastSession: '2024-01-14',
          progress: 60,
          emotion: '😐'
        },
        {
          id: 3,
          name: 'María Rodríguez',
          age: 9,
          avatar: '👧',
          lastSession: '2024-01-13',
          progress: 90,
          emotion: '😄'
        },
        {
          id: 4,
          name: 'Lucía Fernández',
          age: 10,
          avatar: '👧',
          lastSession: '2024-01-12',
          progress: 45,
          emotion: '😢'
        }
      ]);

      setUpcomingSessions([
        {
          id: 1,
          childName: 'Ana García',
          time: '10:00 AM',
          date: '2024-01-16',
          type: 'Sesión Regular'
        },
        {
          id: 2,
          childName: 'Carlos López',
          time: '11:30 AM',
          date: '2024-01-16',
          type: 'Evaluación'
        },
        {
          id: 3,
          childName: 'María Rodríguez',
          time: '03:00 PM',
          date: '2024-01-16',
          type: 'Seguimiento'
        }
      ]);

      setStats({
        totalChildren: 32,
        activeSessions: 25,
        pendingReports: 4,
        monthlyProgress: 18
      });
    };

    loadData();
  }, []);

  const quickActions = [
    {
      title: 'Crear Reporte',
      description: 'Generar nuevo reporte de evaluación',
      icon: '📊',
      color: '#4ECDC4',
      path: '/reportes',
      badge: '4 pendientes'
    },
    {
      title: 'Análisis Avanzado',
      description: 'Estadísticas y tendencias',
      icon: '📈',
      color: '#96CEB4',
      path: '/analisis-avanzado', // ✅ CORREGIDO: era '/analisis'
      badge: 'Nuevo'
    }
  ];

  const features = [
    {
      icon: '🛡️',
      title: 'Confidencialidad Total',
      description: 'Toda la información está protegida y encriptada'
    },
    {
      icon: '📱',
      title: 'Acceso Móvil',
      description: 'Disponible en todos tus dispositivos'
    },
    {
      icon: '🔔',
      title: 'Notificaciones Inteligentes',
      description: 'Alertas importantes y recordatorios'
    },
    {
      icon: '🤝',
      title: 'Colaboración',
      description: 'Comparte información con otros profesionales'
    }
  ];

  return (
    <div className="psychologist-dashboard">
      {/* Header Mejorado */}
      <header className="dashboard-header">
        <div className="header-content">
          <div className="logo-section">
            <div className="logo-emoji">🧠</div>
            <h1 className="logo-text">SINTIENDO</h1>
            <div className="professional-badge">Profesional</div>
          </div>
          
          {/* Header Actions - CAMBIADO AL LADO DERECHO */}
          <div className="header-actions">
            {/* Perfil - PRIMERO AHORA */}
            <div className="user-section" ref={profileMenuRef}>
              <div 
                className={`user-avatar ${isLoggingOut ? 'logging-out' : ''}`}
                onClick={toggleProfileMenu}
              >
                <span className="avatar-emoji">👩‍⚕️</span>
                <div className="user-status"></div>
                {isLoggingOut && (
                  <div className="logout-loader">
                    <div className="loader-spinner"></div>
                  </div>
                )}
              </div>
              
              {showProfileMenu && (
                <div className="user-menu">
                  <div className="user-info">
                    <div className="user-name">Dra. Elena Rodríguez</div>
                    <div className="user-email">e.rodriguez@sintiendo.com</div>
                  </div>
                  
                  <div className="menu-divider"></div>
                  
                  <button className="menu-item profile" onClick={handleProfileClick}>
                    <span className="menu-icon">👤</span>
                    <span className="menu-text">Mi Perfil</span>
                    <span className="menu-arrow">→</span>
                  </button>
                  
                  <button 
                    className="menu-item settings"
                    onClick={() => navigate('/configuracion')}
                  >
                    <span className="menu-icon">⚙️</span>
                    <span className="menu-text">Configuración</span>
                    <span className="menu-arrow">→</span>
                  </button>
                  
                  <button 
                    className="menu-item help"
                    onClick={() => navigate('/ayuda')}
                  >
                    <span className="menu-icon">❓</span>
                    <span className="menu-text">Centro de Ayuda</span>
                    <span className="menu-arrow">→</span>
                  </button>
                  
                  <div className="menu-divider"></div>
                  
                  <button 
                    className={`menu-item logout ${isLoggingOut ? 'processing' : ''}`}
                    onClick={handleLogout}
                    disabled={isLoggingOut}
                  >
                    <span className="menu-icon">
                      {isLoggingOut ? '⏳' : '🚪'}
                    </span>
                    <span className="menu-text">
                      {isLoggingOut ? 'Cerrando sesión...' : 'Cerrar Sesión'}
                    </span>
                    {!isLoggingOut && <span className="menu-arrow">→</span>}
                  </button>

                  <div className="menu-footer">
                    <div className="session-info">
                      <span className="session-label">Sesión activa desde:</span>
                      <span className="session-time">Hoy, 08:45 AM</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Notificaciones - SEGUNDO AHORA */}
            <div className="notification-container">
              <button className="notification-btn">
                <span className="notification-icon">🔔</span>
                <span className="notification-badge">5</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section Mejorado con Imagen de Fondo */}
      <section className="dashboard-hero">
        <div className="hero-background">
          <img 
            src="https://images.pexels.com/photos/220455/pexels-photo-220455.jpeg" 
            alt="Consultorio psicológico profesional" 
            className="hero-bg-image"
          />
          <div className="hero-overlay"></div>
        </div>
        
        <div className="hero-content">
          <div className="welcome-section">
            <div className="greeting-content">
              <div className="greeting-badge">
                <span className="waving-hand">👋</span>
                ¡Bienvenida de nuevo, Dra. Elena!
              </div>
              
              <h1 className="hero-title">
                <span className="title-main">Tu Espacio Profesional</span>
                <span className="title-accent">Donde Cada Emoción Cuenta</span>
              </h1>
              
              <p className="hero-subtitle">
                Gestiona, analiza y acompaña el desarrollo emocional de tus pacientes 
                con herramientas especializadas diseñadas para profesionales de la salud mental.
              </p>

              <div className="hero-cta-buttons">
                <button 
                  className="cta-primary"
                  onClick={() => navigate('/sesiones')}
                >
                  <span>VER AGENDA DEL DÍA</span>
                  <span className="cta-arrow">→</span>
                </button>
                <button 
                  className="cta-secondary"
                  onClick={() => navigate('/reportes')}
                >
                  <span>EXPLORAR REPORTES</span>
                </button>
              </div>
            </div>
            
            <div className="quick-stats">
              <div className="stat-card">
                <div className="stat-icon">👦</div>
                <div className="stat-info">
                  <div className="stat-number">32</div>
                  <div className="stat-label">Pacientes Activos</div>
                </div>
                <div className="stat-trend positive">+12%</div>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon">📊</div>
                <div className="stat-info">
                  <div className="stat-number">25</div>
                  <div className="stat-label">Sesiones Este Mes</div>
                </div>
                <div className="stat-trend positive">+8%</div>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon">📝</div>
                <div className="stat-info">
                  <div className="stat-number">4</div>
                  <div className="stat-label">Reportes Pendientes</div>
                </div>
                <div className="stat-trend warning">¡Prioridad!</div>
              </div>

              <div className="stat-card">
                <div className="stat-icon">⭐</div>
                <div className="stat-info">
                  <div className="stat-number">98%</div>
                  <div className="stat-label">Satisfacción</div>
                </div>
                <div className="stat-trend positive">+5%</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="dashboard-main">
        <div className="container">
          {/* Quick Actions Section */}
          <section className="quick-actions-section">
            <div className="section-header">
              <h2>Acciones Rápidas</h2>
              <p>Gestiona tu práctica profesional de manera eficiente</p>
            </div>
            
            <div className="actions-grid">
              {quickActions.map((action, index) => (
                <div 
                  key={index} 
                  className="action-card"
                  style={{ '--card-color': action.color }}
                  onClick={() => handleQuickAction(action.path)} // ✅ USAR navigate EN VEZ DE <a>
                >
                  <div className="card-glow"></div>
                  <div className="card-header">
                    <div 
                      className="action-icon"
                      style={{ background: action.color }}
                    >
                      {action.icon}
                    </div>
                    {action.badge && (
                      <span 
                        className="action-badge"
                        style={{ background: action.color }}
                      >
                        {action.badge}
                      </span>
                    )}
                  </div>
                  
                  <div className="card-content">
                    <h3>{action.title}</h3>
                    <p>{action.description}</p>
                  </div>
                  
                  <div className="action-arrow">→</div>
                </div>
              ))}
            </div>
          </section>

          {/* Content Grid */}
          <div className="content-grid">
            {/* Recent Children */}
            <section className="recent-children">
              <div className="section-header">
                <h3>Pacientes Recientes</h3>
                <button 
                  className="view-all"
                  onClick={() => navigate('/pacientes')}
                >
                  Ver todos →
                </button>
              </div>
              
              <div className="children-list">
                {recentChildren.map((child) => (
                  <div key={child.id} className="child-card">
                    <div className="child-avatar">
                      {child.avatar}
                      <div className="emotion-indicator">
                        {child.emotion}
                      </div>
                    </div>
                    
                    <div className="child-info">
                      <h4>{child.name}</h4>
                      <p>{child.age} años • Última sesión: {child.lastSession}</p>
                    </div>
                    
                    <div className="child-progress">
                      <div className="progress-bar">
                        <div 
                          className="progress-fill" 
                          style={{ width: `${child.progress}%` }}
                        ></div>
                      </div>
                      <div className="progress-text">{child.progress}%</div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Upcoming Sessions */}
            <section className="upcoming-sessions">
              <div className="section-header">
                <h3>Próximas Sesiones</h3>
                <button 
                  className="view-all"
                  onClick={() => navigate('/sesiones')}
                >
                  Ver agenda →
                </button>
              </div>
              
              <div className="sessions-list">
                {upcomingSessions.map((session) => (
                  <div key={session.id} className="session-card">
                    <div className="session-time">
                      <div className="time">{session.time}</div>
                      <div className="date">{session.date}</div>
                    </div>
                    
                    <div className="session-info">
                      <h4>{session.childName}</h4>
                      <p>{session.type}</p>
                    </div>
                    
                    <button className="session-action">
                      Iniciar →
                    </button>
                  </div>
                ))}
              </div>
              
              <div className="quick-schedule">
                <button 
                  className="schedule-btn"
                  onClick={() => navigate('/sesiones')}
                >
                  <span className="plus-icon">+</span>
                  Agendar Nueva Sesión
                </button>
              </div>
            </section>
          </div>

          {/* Features Section */}
          <section className="features-section">
            <div className="section-header centered">
              <h2>Características Profesionales</h2>
              <p>Herramientas diseñadas específicamente para psicólogos</p>
            </div>
            
            <div className="features-grid">
              {features.map((feature, index) => (
                <div key={index} className="feature-card">
                  <div className="feature-icon">{feature.icon}</div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>

      {/* Footer Elegante */}
      <footer className="dashboard-footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <div className="footer-logo">SINTIENDO</div>
              <p>
                Plataforma profesional para el desarrollo emocional infantil. 
                Diseñada con 💙 para psicólogos comprometidos.
              </p>
            </div>
            
            <div className="footer-links">
              <div className="link-group">
                <h4>Profesional</h4>
                <button onClick={() => navigate('/pacientes')}>Gestión de Pacientes</button>
                <button onClick={() => navigate('/reportes')}>Reportes Clínicos</button>
                <button onClick={() => navigate('/analisis-avanzado')}>Análisis Avanzado</button>
                <button onClick={() => navigate('/recursos')}>Recursos</button>
              </div>
              
              <div className="link-group">
                <h4>Plataforma</h4>
                <button onClick={() => navigate('/caracteristicas')}>Características</button>
                <button onClick={() => navigate('/precios')}>Planes</button>
                <button onClick={() => navigate('/soporte')}>Soporte</button>
                <button onClick={() => navigate('/actualizaciones')}>Actualizaciones</button>
              </div>
              
              <div className="link-group">
                <h4>Legal</h4>
                <button onClick={() => navigate('/privacidad')}>Privacidad</button>
                <button onClick={() => navigate('/terminos')}>Términos</button>
                <button onClick={() => navigate('/confidencialidad')}>Confidencialidad</button>
                <button onClick={() => navigate('/compliance')}>Compliance</button>
              </div>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>© 2024 SINTIENDO Professional. Todos los derechos reservados.</p>
            <p>Herramienta certificada para profesionales de la salud mental</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PsychologistDashboard;