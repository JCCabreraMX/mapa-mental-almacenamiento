import React, { useState } from 'react';
import { Database, HardDrive, Cloud, Server, Cpu, Network, TrendingUp, Calendar } from 'lucide-react';

const MapaMentalAlmacenamiento = () => {
  const [selectedEra, setSelectedEra] = useState(null);

  const eras = [
    {
      id: 1,
      periodo: "1950s - 1960s",
      titulo: "Sistemas de Archivos",
      icon: HardDrive,
      color: "from-blue-400 to-blue-600",
      caracteristicas: [
        "Archivos planos y secuenciales",
        "Cintas magnéticas",
        "Tarjetas perforadas",
        "Procesamiento por lotes (batch)"
      ],
      limitaciones: "Redundancia de datos, falta de integridad, acceso secuencial lento"
    },
    {
      id: 2,
      periodo: "1970s - 1980s",
      titulo: "Bases de Datos Relacionales",
      icon: Database,
      color: "from-green-400 to-green-600",
      caracteristicas: [
        "Modelo relacional (Codd)",
        "SQL como lenguaje estándar",
        "SGBD: Oracle, DB2, SQL Server",
        "Normalización de datos"
      ],
      limitaciones: "Rendimiento limitado para análisis complejos"
    },
    {
      id: 3,
      periodo: "1980s - 1990s",
      titulo: "Data Warehouses",
      icon: Server,
      color: "from-purple-400 to-purple-600",
      caracteristicas: [
        "Almacenamiento orientado a temas",
        "Datos históricos integrados",
        "Modelo dimensional (Kimball)",
        "ETL (Extract, Transform, Load)"
      ],
      limitaciones: "Alto costo de implementación y mantenimiento"
    },
    {
      id: 4,
      periodo: "1990s - 2000s",
      titulo: "OLAP y Data Marts",
      icon: Cpu,
      color: "from-yellow-400 to-yellow-600",
      caracteristicas: [
        "Cubos multidimensionales",
        "Análisis ad-hoc rápido",
        "Data Marts departamentales",
        "MDX (Multidimensional Expressions)"
      ],
      limitaciones: "Escalabilidad limitada para big data"
    },
    {
      id: 5,
      periodo: "2000s - 2010s",
      titulo: "Big Data y NoSQL",
      icon: Network,
      color: "from-red-400 to-red-600",
      caracteristicas: [
        "Hadoop y MapReduce",
        "Bases de datos NoSQL",
        "Procesamiento distribuido",
        "Datos no estructurados"
      ],
      limitaciones: "Complejidad en la gestión y consultas"
    },
    {
      id: 6,
      periodo: "2010s - Presente",
      titulo: "Cloud y Data Lakes",
      icon: Cloud,
      color: "from-cyan-400 to-cyan-600",
      caracteristicas: [
        "Almacenamiento en la nube",
        "Data Lakes (todos los formatos)",
        "Arquitectura Lambda/Kappa",
        "Serverless computing"
      ],
      limitaciones: "Seguridad y gobernanza de datos"
    },
    {
      id: 7,
      periodo: "Actualidad",
      titulo: "IA y Almacenamiento Inteligente",
      icon: TrendingUp,
      color: "from-pink-400 to-pink-600",
      caracteristicas: [
        "Data Lakehouse (Databricks)",
        "Almacenamiento con IA/ML integrado",
        "Real-time analytics",
        "Arquitecturas híbridas multicloud"
      ],
      limitaciones: "Costos variables y dependencia de proveedores"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Título principal */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4 flex items-center justify-center gap-4">
            <Calendar className="w-12 h-12 text-cyan-400" />
            Evolución de Sistemas de Almacenamiento de Datos
          </h1>
          <p className="text-gray-300 text-lg"><strong>Hitos mas importantes en su evolución</strong></p>
        </div>

        {/* Instrucciones */}
        <div className="mt-16 bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
          <p className="text-white text-lg">
            💡 <span className="font-semibold">Haz clic en cada etapa</span> para ver más detalles sobre características y limitaciones
          </p>
        </div>

        <br>

        </br>

        {/* Línea de tiempo */}
        <div className="relative">
          {/* Línea central */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-cyan-400 via-purple-500 to-pink-500"></div>

          {/* Eras */}
          <div className="space-y-16">
            {eras.map((era, index) => {
              const Icon = era.icon;
              const isLeft = index % 2 === 0;
              
              return (
                <div key={era.id} className={`flex items-center ${isLeft ? 'flex-row' : 'flex-row-reverse'}`}>
                  {/* Contenido */}
                  <div className={`w-5/12 ${isLeft ? 'text-right pr-8' : 'text-left pl-8'}`}>
                    <div 
                      className={`bg-gradient-to-br ${era.color} p-6 rounded-2xl shadow-2xl cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-cyan-500/50 ${selectedEra === era.id ? 'ring-4 ring-white' : ''}`}
                      onClick={() => setSelectedEra(selectedEra === era.id ? null : era.id)}
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <Icon className="w-8 h-8 text-white" />
                        <div>
                          <p className="text-white text-sm font-semibold opacity-90">{era.periodo}</p>
                          <h3 className="text-white text-2xl font-bold">{era.titulo}</h3>
                        </div>
                      </div>
                      
                      {selectedEra === era.id && (
                        <div className="mt-4 space-y-3 text-white">
                          <div className="bg-white/20 rounded-lg p-3">
                            <p className="font-semibold mb-2">Características:</p>
                            <ul className="text-sm space-y-1">
                              {era.caracteristicas.map((car, i) => (
                                <li key={i}>• {car}</li>
                              ))}
                            </ul>
                          </div>
                          <div className="bg-white/20 rounded-lg p-3">
                            <p className="font-semibold mb-1">Limitaciones:</p>
                            <p className="text-sm">{era.limitaciones}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Nodo central */}
                  <div className="w-2/12 flex justify-center">
                    <div className={`w-16 h-16 bg-gradient-to-br ${era.color} rounded-full flex items-center justify-center shadow-lg z-10 border-4 border-slate-900`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                  </div>

                  {/* Espacio vacío */}
                  <div className="w-5/12"></div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-gray-400 text-sm">
          <p>Práctica #1 - Inteligencia de Negocios con Power BI</p>
          <p>Mapa Mental: Cronología de Sistemas de Almacenamiento de Datos</p>
          <p><strong>Hecho por: </strong>Julio César De la Cruz Cabrera <strong>@GeoZion</strong></p>
        </div>
      </div>
    </div>
  );
};

export default MapaMentalAlmacenamiento;