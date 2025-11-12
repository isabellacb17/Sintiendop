import React, { useState, useEffect } from 'react';
import './AnalisisAvanzado.css';

const AnalisisAvanzado = () => {
  const [niñoSeleccionado, setNiñoSeleccionado] = useState(null);
  const [mostrarDropdown, setMostrarDropdown] = useState(false);
  const [datosEstadisticas, setDatosEstadisticas] = useState(null);

  // Datos de ejemplo para los niños
  const niños = [
    {
      id: 1,
      nombre: "Lucas Martinez",
      emociones: [
        { emocion: "Feliz", cantidad: 12, color: "#FFD700" },
        { emocion: "Triste", cantidad: 3, color: "#4169E1" },
        { emocion: "Enojado", cantidad: 2, color: "#FF4500" },
        { emocion: "Sorprendido", cantidad: 5, color: "#32CD32" },
        { emocion: "Asustado", cantidad: 1, color: "#8A2BE2" }
      ],
      actividades: [
        { actividad: "Emojis", frecuencia: 15, color: "#FF6B6B" },
        { actividad: "Diario", frecuencia: 8, color: "#4ECDC4" },
        { actividad: "Arte", frecuencia: 6, color: "#45B7D1" },
        { actividad: "Audios", frecuencia: 4, color: "#96CEB4" }
      ],
      diario: [
        { mes: "Enero", entradas: 5 },
        { mes: "Febrero", entradas: 3 },
        { mes: "Marzo", entradas: 7 },
        { mes: "Abril", entradas: 4 }
      ],
      registrosSemanales: [
        { semana: "Sem 1", registros: 8 },
        { semana: "Sem 2", registros: 12 },
        { semana: "Sem 3", registros: 6 },
        { semana: "Sem 4", registros: 10 }
      ]
    },
    {
      id: 2,
      nombre: "Ana Garcia",
      emociones: [
        { emocion: "Feliz", cantidad: 18, color: "#FFD700" },
        { emocion: "Triste", cantidad: 2, color: "#4169E1" },
        { emocion: "Enojado", cantidad: 1, color: "#FF4500" },
        { emocion: "Sorprendido", cantidad: 7, color: "#32CD32" },
        { emocion: "Asustado", cantidad: 0, color: "#8A2BE2" }
      ],
      actividades: [
        { actividad: "Emojis", frecuencia: 22, color: "#FF6B6B" },
        { actividad: "Diario", frecuencia: 12, color: "#4ECDC4" },
        { actividad: "Arte", frecuencia: 9, color: "#45B7D1" },
        { actividad: "Audios", frecuencia: 7, color: "#96CEB4" }
      ],
      diario: [
        { mes: "Enero", entradas: 8 },
        { mes: "Febrero", entradas: 6 },
        { mes: "Marzo", entradas: 10 },
        { mes: "Abril", entradas: 7 }
      ],
      registrosSemanales: [
        { semana: "Sem 1", registros: 12 },
        { semana: "Sem 2", registros: 15 },
        { semana: "Sem 3", registros: 8 },
        { semana: "Sem 4", registros: 14 }
      ]
    }
  ];

  useEffect(() => {
    // Seleccionar el primer niño por defecto
    if (niños.length > 0 && !niñoSeleccionado) {
      setNiñoSeleccionado(niños[0]);
    }
  }, []);

  const seleccionarNiño = (niño) => {
    setNiñoSeleccionado(niño);
    setMostrarDropdown(false);
  };

  // Componente para gráfico de torta
  const GraficoTorta = ({ datos, titulo }) => {
    const total = datos.reduce((sum, item) => sum + item.cantidad, 0);
    let currentAngle = 0;

    return (
      <div className="grafico-torta">
        <h3>{titulo}</h3>
        <div className="torta-container">
          <svg width="200" height="200" viewBox="0 0 200 200">
            {datos.map((item, index) => {
              const percentage = (item.cantidad / total) * 100;
              const angle = (percentage / 100) * 360;
              const largeArc = angle > 180 ? 1 : 0;
              
              const x1 = 100 + 80 * Math.cos(currentAngle * Math.PI / 180);
              const y1 = 100 + 80 * Math.sin(currentAngle * Math.PI / 180);
              currentAngle += angle;
              const x2 = 100 + 80 * Math.cos(currentAngle * Math.PI / 180);
              const y2 = 100 + 80 * Math.sin(currentAngle * Math.PI / 180);

              const pathData = [
                `M 100 100`,
                `L ${x1} ${y1}`,
                `A 80 80 0 ${largeArc} 1 ${x2} ${y2}`,
                `Z`
              ].join(' ');

              return (
                <path
                  key={index}
                  d={pathData}
                  fill={item.color}
                  stroke="#fff"
                  strokeWidth="2"
                />
              );
            })}
          </svg>
        </div>
        <div className="leyenda-torta">
          {datos.map((item, index) => (
            <div key={index} className="item-leyenda">
              <div 
                className="color-leyenda" 
                style={{ backgroundColor: item.color }}
              ></div>
              <span>{item.emocion}: {item.cantidad}</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // Componente para gráfico de barras
  const GraficoBarras = ({ datos, titulo, color }) => {
    const maxValor = Math.max(...datos.map(item => item.frecuencia));
    
    return (
      <div className="grafico-barras">
        <h3>{titulo}</h3>
        <div className="barras-container">
          {datos.map((item, index) => (
            <div key={index} className="barra-item">
              <div className="barra-label">{item.actividad}</div>
              <div className="barra-wrapper">
                <div 
                  className="barra"
                  style={{ 
                    width: `${(item.frecuencia / maxValor) * 100}%`,
                    backgroundColor: item.color
                  }}
                >
                  <span className="barra-valor">{item.frecuencia}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // Componente para gráfico de líneas
  const GraficoLineas = ({ datos, titulo, color }) => {
    const maxValor = Math.max(...datos.map(item => item.entradas));
    const points = datos.map((item, index) => {
      const x = (index / (datos.length - 1)) * 100;
      const y = 100 - (item.entradas / maxValor) * 100;
      return `${x},${y}`;
    }).join(' ');

    return (
      <div className="grafico-lineas">
        <h3>{titulo}</h3>
        <div className="lineas-container">
          <svg width="100%" height="200" viewBox="0 0 100 100">
            <polyline
              fill="none"
              stroke={color}
              strokeWidth="2"
              points={points}
            />
            {datos.map((item, index) => {
              const x = (index / (datos.length - 1)) * 100;
              const y = 100 - (item.entradas / maxValor) * 100;
              return (
                <circle
                  key={index}
                  cx={x}
                  cy={y}
                  r="2"
                  fill={color}
                />
              );
            })}
          </svg>
          <div className="eje-x">
            {datos.map((item, index) => (
              <div key={index} className="etiqueta-eje">
                {item.mes}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  if (!niñoSeleccionado) {
    return <div>Cargando...</div>;
  }

  return (
    <div className="analisis-avanzado">
      <header className="header-analisis">
        <h1>Análisis Avanzado</h1>
        <p>Estadísticas y tendencias emocionales</p>
      </header>

      {/* Selector de niño */}
      <div className="selector-niño">
        <button 
          className="dropdown-button"
          onClick={() => setMostrarDropdown(!mostrarDropdown)}
        >
          {niñoSeleccionado.nombre} ▼
        </button>
        {mostrarDropdown && (
          <div className="dropdown-menu">
            {niños.map(niño => (
              <div
                key={niño.id}
                className="dropdown-item"
                onClick={() => seleccionarNiño(niño)}
              >
                {niño.nombre}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Resumen general */}
      <div className="resumen-general">
        <h2>Resumen de {niñoSeleccionado.nombre}</h2>
        <div className="tarjetas-resumen">
          <div className="tarjeta">
            <h3>Total Emociones</h3>
            <p className="numero-grande">
              {niñoSeleccionado.emociones.reduce((sum, emo) => sum + emo.cantidad, 0)}
            </p>
          </div>
          <div className="tarjeta">
            <h3>Actividades Realizadas</h3>
            <p className="numero-grande">
              {niñoSeleccionado.actividades.reduce((sum, act) => sum + act.frecuencia, 0)}
            </p>
          </div>
          <div className="tarjeta">
            <h3>Entradas en Diario</h3>
            <p className="numero-grande">
              {niñoSeleccionado.diario.reduce((sum, dia) => sum + dia.entradas, 0)}
            </p>
          </div>
        </div>
      </div>

      {/* Gráficos */}
      <div className="grid-graficos">
        <div className="columna-graficos">
          <GraficoTorta 
            datos={niñoSeleccionado.emociones}
            titulo="Distribución de Emociones"
          />
          <GraficoBarras
            datos={niñoSeleccionado.actividades}
            titulo="Frecuencia de Actividades"
          />
        </div>
        <div className="columna-graficos">
          <GraficoLineas
            datos={niñoSeleccionado.diario}
            titulo="Evolución Mensual - Diario"
            color="#667eea"
          />
          <GraficoBarras
            datos={niñoSeleccionado.registrosSemanales.map(item => ({
              actividad: item.semana,
              frecuencia: item.registros,
              color: "#FF6B6B"
            }))}
            titulo="Registros por Semana"
          />
        </div>
      </div>

      {/* Actividades detalladas */}
      <div className="actividades-detalle">
        <h2>Análisis por Actividad</h2>
        <div className="grid-actividades">
          <div className="actividad-item">
            <h3>🎭 Expresión con Emojis</h3>
            <p>El niño ha expresado {niñoSeleccionado.emociones.reduce((sum, emo) => sum + emo.cantidad, 0)} emociones diferentes</p>
          </div>
          <div className="actividad-item">
            <h3>📖 Diario del Corazón</h3>
            <p>{niñoSeleccionado.diario.reduce((sum, dia) => sum + dia.entradas, 0)} entradas escritas</p>
          </div>
          <div className="actividad-item">
            <h3>🎨 Arte Emocional</h3>
            <p>{niñoSeleccionado.actividades.find(a => a.actividad === "Arte")?.frecuencia || 0} dibujos creados</p>
          </div>
          <div className="actividad-item">
            <h3>🎤 Audios del Corazón</h3>
            <p>{niñoSeleccionado.actividades.find(a => a.actividad === "Audios")?.frecuencia || 0} grabaciones realizadas</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalisisAvanzado;