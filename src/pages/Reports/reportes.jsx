import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './reportes.css';

const Reportes = () => {
  const [ninoSeleccionado, setNinoSeleccionado] = useState(null);
  const [desplegableAbierto, setDesplegableAbierto] = useState(false);
  const [reportesGuardados, setReportesGuardados] = useState([]);
  const [mostrarReportes, setMostrarReportes] = useState(false);
  const [formData, setFormData] = useState({
    titulo: '',
    fecha: '',
    observaciones: '',
    emociones: '',
    recomendaciones: ''
  });

  // Datos de ejemplo
  const datosNinos = [
    {
      id: 1,
      nombre: "Lucas Martinez",
      actividadesTotales: 32,
      emocionDominante: "Aburrimiento",
      progreso: "Bueno",
      ultimoInforme: "2025-10-19"
    },
    {
      id: 2,
      nombre: "Ana García",
      actividadesTotales: 28,
      emocionDominante: "Felicidad",
      progreso: "Excelente",
      ultimoInforme: "2025-10-18"
    }
  ];

  // Cargar reportes del localStorage al iniciar
  useEffect(() => {
    const reportesStorage = localStorage.getItem('reportesPsicologicos');
    if (reportesStorage) {
      setReportesGuardados(JSON.parse(reportesStorage));
    }
    
    // Seleccionar el primer niño por defecto
    if (datosNinos.length > 0 && !ninoSeleccionado) {
      setNinoSeleccionado(datosNinos[0]);
    }
  }, []);

  // Guardar reportes en localStorage cuando cambien
  useEffect(() => {
    localStorage.setItem('reportesPsicologicos', JSON.stringify(reportesGuardados));
  }, [reportesGuardados]);

  const alternarDesplegable = () => {
    setDesplegableAbierto(!desplegableAbierto);
  };

  const cambiarNino = (nino) => {
    setNinoSeleccionado(nino);
    setDesplegableAbierto(false);
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleGenerarInforme = () => {
    if (!formData.titulo || !formData.fecha) {
      alert('Por favor, completa los campos obligatorios (*)');
      return;
    }

    const nuevoReporte = {
      id: Date.now(),
      ninoId: ninoSeleccionado.id,
      ninoNombre: ninoSeleccionado.nombre,
      ...formData,
      fechaCreacion: new Date().toISOString(),
      estado: 'completado'
    };

    setReportesGuardados(prev => [nuevoReporte, ...prev]);
    
    // Limpiar formulario
    setFormData({
      titulo: '',
      fecha: '',
      observaciones: '',
      emociones: '',
      recomendaciones: ''
    });

    alert('Informe generado y guardado exitosamente');
  };

  const handleGuardarBorrador = () => {
    if (!formData.titulo) {
      alert('Por favor, ingresa al menos un título para el borrador');
      return;
    }

    const borrador = {
      id: Date.now(),
      ninoId: ninoSeleccionado.id,
      ninoNombre: ninoSeleccionado.nombre,
      ...formData,
      fechaCreacion: new Date().toISOString(),
      estado: 'borrador'
    };

    setReportesGuardados(prev => [borrador, ...prev]);
    
    // Limpiar formulario
    setFormData({
      titulo: '',
      fecha: '',
      observaciones: '',
      emociones: '',
      recomendaciones: ''
    });

    alert('Borrador guardado exitosamente');
  };

  const handleExportarPDF = (reporte) => {
    // Simulación de exportación PDF
    const contenido = `
      INFORME PSICOLÓGICO
      ===================
      
      Título: ${reporte.titulo}
      Niño: ${reporte.ninoNombre}
      Fecha: ${reporte.fecha}
      
      OBSERVACIONES:
      ${reporte.observaciones}
      
      ANÁLISIS EMOCIONAL:
      ${reporte.emociones}
      
      RECOMENDACIONES:
      ${reporte.recomendaciones}
      
      Generado el: ${new Date(reporte.fechaCreacion).toLocaleDateString()}
    `;
    
    const blob = new Blob([contenido], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `informe-${reporte.ninoNombre}-${reporte.fecha}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    alert(`Informe de ${reporte.ninoNombre} exportado exitosamente`);
  };

  const eliminarReporte = (id) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este informe?')) {
      setReportesGuardados(prev => prev.filter(reporte => reporte.id !== id));
    }
  };

  const getReportesDelNino = () => {
    if (!ninoSeleccionado) return [];
    return reportesGuardados.filter(reporte => reporte.ninoId === ninoSeleccionado.id);
  };

  const reportesDelNino = getReportesDelNino();

  return (
    <div className="reports-container">
      {/* Burbujas flotantes de fondo */}
      <div className="floating-bubbles">
        <div className="bubble"></div>
        <div className="bubble"></div>
        <div className="bubble"></div>
        <div className="bubble"></div>
        <div className="bubble"></div>
      </div>

      {/* Encabezado */}
      <header className="reports-header">
        <div className="logo-text">SINTIENDO</div>
        <div className="header-actions">
          <Link to="/index-adulto" className="btn-dashboard">
            ← Volver al Dashboard
          </Link>
        </div>
      </header>

      {/* Contenido principal */}
      <main className="reports-content">
        <div className="reports-card">
          <h1 className="page-title">Informes Psicológicos</h1>
          <p className="page-subtitle">Genera y gestiona informes psicológicos detallados</p>

          {/* Selector de niño */}
          <div className="child-selector">
            <div className="selector-label">Selecciona un niño:</div>
            <div className="child-dropdown">
              <div 
                className={`dropdown-header ${desplegableAbierto ? 'active' : ''}`}
                onClick={alternarDesplegable}
              >
                <span>
                  {ninoSeleccionado ? ninoSeleccionado.nombre : 'Seleccionar niño'}
                </span>
                <span className="dropdown-icon">▼</span>
              </div>
              
              {desplegableAbierto && (
                <div className="dropdown-list show">
                  {datosNinos.map((nino) => (
                    <div
                      key={nino.id}
                      className={`dropdown-item ${ninoSeleccionado?.id === nino.id ? 'active' : ''}`}
                      onClick={() => cambiarNino(nino)}
                    >
                      <span>{nino.nombre}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Botones de navegación - MEJORADOS */}
          <div className="navigation-buttons">
            <button 
              className={`nav-btn ${!mostrarReportes ? 'active' : ''}`}
              onClick={() => setMostrarReportes(false)}
            >
              <span className="btn-icon">📝</span>
              Nuevo Informe
            </button>
            <button 
              className={`nav-btn ${mostrarReportes ? 'active' : ''}`}
              onClick={() => setMostrarReportes(true)}
            >
              <span className="btn-icon">📚</span>
              Informes Guardados ({reportesDelNino.length})
            </button>
          </div>

          {!mostrarReportes ? (
            /* Vista de nuevo informe */
            <div className="reports-layout">
              {/* Resumen del niño */}
              {ninoSeleccionado && (
                <div className="child-summary">
                  <h3 className="summary-title">Resumen del Niño</h3>
                  <div className="summary-grid">
                    <div className="summary-item">
                      <div className="summary-value">{ninoSeleccionado.actividadesTotales}</div>
                      <div className="summary-label">Actividades Totales</div>
                    </div>
                    <div className="summary-item">
                      <div className="summary-value">{ninoSeleccionado.emocionDominante}</div>
                      <div className="summary-label">Emoción Dominante</div>
                    </div>
                    <div className="summary-item">
                      <div className="summary-value">{ninoSeleccionado.progreso}</div>
                      <div className="summary-label">Progreso</div>
                    </div>
                    <div className="summary-item">
                      <div className="summary-value">{ninoSeleccionado.ultimoInforme}</div>
                      <div className="summary-label">Último Informe</div>
                    </div>
                  </div>
                </div>
              )}

              {/* Formulario de informe */}
              <div className="report-form">
                <h3 className="form-title">Nuevo Informe Psicológico</h3>
                
                <div className="form-group">
                  <label className="form-label required" htmlFor="titulo">
                    Título del Informe
                  </label>
                  <input 
                    type="text" 
                    id="titulo" 
                    className="form-input" 
                    value={formData.titulo}
                    onChange={(e) => handleInputChange('titulo', e.target.value)}
                    placeholder="Ej: Evaluación mensual - Octubre 2024"
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label required" htmlFor="fecha">
                      Fecha
                    </label>
                    <input 
                      type="date" 
                      id="fecha" 
                      className="form-input" 
                      value={formData.fecha}
                      onChange={(e) => handleInputChange('fecha', e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="observaciones">
                    Observaciones
                  </label>
                  <textarea 
                    id="observaciones" 
                    className="form-textarea" 
                    value={formData.observaciones}
                    onChange={(e) => handleInputChange('observaciones', e.target.value)}
                    placeholder="Describe las observaciones principales..."
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="emociones">
                    Análisis Emocional
                  </label>
                  <textarea 
                    id="emociones" 
                    className="form-textarea" 
                    value={formData.emociones}
                    onChange={(e) => handleInputChange('emociones', e.target.value)}
                    placeholder="Analiza las emociones predominantes..."
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="recomendaciones">
                    Recomendaciones
                  </label>
                  <textarea 
                    id="recomendaciones" 
                    className="form-textarea" 
                    value={formData.recomendaciones}
                    onChange={(e) => handleInputChange('recomendaciones', e.target.value)}
                    placeholder="Proporciona recomendaciones para el desarrollo..."
                  />
                </div>

                {/* Botones de acción - MEJORADOS */}
                <div className="action-buttons-container">
                  <div className="action-buttons">
                    <button className="btn btn-primary" onClick={handleGenerarInforme}>
                      <span className="btn-icon">📄</span>
                      Generar Informe
                    </button>
                    <button className="btn btn-success" onClick={handleGuardarBorrador}>
                      <span className="btn-icon">💾</span>
                      Guardar Borrador
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* Vista de reportes guardados */
            <div className="saved-reports">
              <h3 className="form-title">
                Informes de {ninoSeleccionado?.nombre} ({reportesDelNino.length})
              </h3>
              
              {reportesDelNino.length === 0 ? (
                <div className="no-reports">
                  <div className="no-reports-emoji">📝</div>
                  <h4>No hay informes guardados</h4>
                  <p>Comienza creando tu primer informe psicológico</p>
                </div>
              ) : (
                <div className="reports-grid">
                  {reportesDelNino.map((reporte) => (
                    <div key={reporte.id} className="report-card">
                      <div className="report-header">
                        <div className="report-title">{reporte.titulo}</div>
                        <div className={`report-status ${reporte.estado}`}>
                          {reporte.estado === 'borrador' ? '📝 Borrador' : '✅ Completado'}
                        </div>
                      </div>
                      
                      <div className="report-meta">
                        <span className="report-date">📅 {reporte.fecha}</span>
                        <span className="report-created">
                          🕐 {new Date(reporte.fechaCreacion).toLocaleDateString()}
                        </span>
                      </div>
                      
                      {reporte.observaciones && (
                        <div className="report-section">
                          <label>Observaciones:</label>
                          <p>{reporte.observaciones}</p>
                        </div>
                      )}
                      
                      {reporte.emociones && (
                        <div className="report-section">
                          <label>Análisis Emocional:</label>
                          <p>{reporte.emociones}</p>
                        </div>
                      )}
                      
                      {reporte.recomendaciones && (
                        <div className="report-section">
                          <label>Recomendaciones:</label>
                          <p>{reporte.recomendaciones}</p>
                        </div>
                      )}
                      
                      <div className="report-actions">
                        <button 
                          className="btn-action export"
                          onClick={() => handleExportarPDF(reporte)}
                        >
                          📤 Exportar
                        </button>
                        <button 
                          className="btn-action delete"
                          onClick={() => eliminarReporte(reporte.id)}
                        >
                          🗑️ Eliminar
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Reportes;