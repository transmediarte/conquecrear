// Cotización de autónomos (RETA). Cambia cada año: revisar en enero.
// Fuente: Seguridad Social, tablas de 2026 (Orden PJC/297/2026).
// https://www.seg-social.es/wps/portal/wss/internet/Trabajadores/CotizacionRecaudacionTrabajadores/10721/10724/1320/1322

export const autonomos = {
  anio: 2026,
  comprobado: '2026-12-08',
  fuente: 'https://www.seg-social.es/wps/portal/wss/internet/Trabajadores/CotizacionRecaudacionTrabajadores/10721/10724/1320/1322',
  // Tipo total: contingencias comunes 28,30 + profesionales 1,30 + cese 0,9 + formación 0,1 + MEI 0,9
  tipo: 31.5,
  // Deducción por gastos genéricos al calcular los rendimientos computables (persona física)
  gastosGenericos: 7,
  // Tarifa plana de nuevos autónomos: 80 € más el MEI
  tarifaPlana: 88.64,
  tramos: [
    { tabla: 'Reducida', tramo: 1, hasta: 670, min: 653.59, max: 718.94 },
    { tabla: 'Reducida', tramo: 2, hasta: 900, min: 718.95, max: 900 },
    { tabla: 'Reducida', tramo: 3, hasta: 1166.7, estricto: true, min: 849.67, max: 1166.7 },
    { tabla: 'General', tramo: 1, hasta: 1300, min: 950.98, max: 1300 },
    { tabla: 'General', tramo: 2, hasta: 1500, min: 960.78, max: 1500 },
    { tabla: 'General', tramo: 3, hasta: 1700, min: 960.78, max: 1700 },
    { tabla: 'General', tramo: 4, hasta: 1850, min: 1143.79, max: 1850 },
    { tabla: 'General', tramo: 5, hasta: 2030, min: 1209.15, max: 2030 },
    { tabla: 'General', tramo: 6, hasta: 2330, min: 1274.51, max: 2330 },
    { tabla: 'General', tramo: 7, hasta: 2760, min: 1356.21, max: 2760 },
    { tabla: 'General', tramo: 8, hasta: 3190, min: 1437.91, max: 3190 },
    { tabla: 'General', tramo: 9, hasta: 3620, min: 1519.61, max: 3620 },
    { tabla: 'General', tramo: 10, hasta: 4050, min: 1601.31, max: 4050 },
    { tabla: 'General', tramo: 11, hasta: 6000, min: 1732.03, max: 5101.2 },
    { tabla: 'General', tramo: 12, hasta: null, min: 1928.1, max: 5101.2 }
  ]
};
