// Protocolos de prueba por categoría, que se muestran en /como-analizo/.
// Para añadir una categoría nueva (por ejemplo, IA para crear imágenes), basta con
// añadir otro objeto a esta lista con el mismo formato: la página la muestra sola.
// Fuente del protocolo de tabletas: documento del proyecto claude/protocolo-pruebas-tabletas.md

export const protocolos = [
  {
    id: 'tabletas-graficas',
    nombre: 'Tabletas gráficas',
    intro: 'Pruebo todas las tabletas con las mismas aplicaciones y el mismo pincel de referencia: Krita en el ordenador, porque es gratuito y funciona en Windows, Mac y Linux; Procreate en el iPad, y Clip Studio Paint cuando tengo licencia. El pincel es un redondo básico, con la presión controlando tamaño y opacidad, sin estabilizador y con la curva de presión por defecto. Si un ajuste mejora el resultado, lo enseño aparte, pero la comparación se hace siempre con los valores de fábrica. Todas las pruebas se hacen sobre la misma lámina, con zonas fijas para cada una, para poder comparar imagen contra imagen. Como referencia dentro de las pruebas uso un iPad Air con Apple Pencil Pro.',
    bloques: [
      {
        nombre: 'Trazo',
        pruebas: [
          ['Fuerza mínima de activación', 'apoyo la punta sobre una báscula de cocina de precisión y aumento la presión hasta que aparece la línea. El resultado, en gramos, es aproximado.'],
          ['Curva de presión', 'un trazo lento de la presión mínima a la máxima, tres veces, para ver si la progresión es suave o da saltos.'],
          ['Presión constante', 'líneas largas con la misma presión, para comprobar que el grosor se mantiene.'],
          ['Entradas y salidas del trazo', 'tramado rápido y trazos que se afinan en los extremos, clave para entintar.'],
          ['Inclinación', 'sombreado con un pincel sensible a la inclinación del lápiz.'],
          ['Diagonales lentas con regla', 'para detectar temblor u ondulación en la línea.']
        ]
      },
      {
        nombre: 'Precisión',
        pruebas: [
          ['Precisión y paralaje', 'puntos sobre una cuadrícula en el centro y en las cuatro esquinas, fotografiados de frente y en ángulo, para medir la distancia entre la punta y el punto dibujado.'],
          ['Retraso', 'grabo un trazo rápido con el móvil a cámara lenta, a 240 fotogramas por segundo, y cuento los fotogramas entre la punta y la línea. Cada fotograma equivale a unos 4,2 milisegundos: es una estimación honesta, sin equipo de laboratorio.']
        ]
      },
      {
        nombre: 'Pantalla',
        nota: 'solo en tabletas con pantalla',
        pruebas: [
          ['Pantalla', 'brillo, reflejos, separación entre el cristal y la imagen, y juicio visual del color frente a una referencia. No tengo colorímetro, así que no doy cifras propias de gama de color: cito las del fabricante e indico la fuente.']
        ]
      },
      {
        nombre: 'Construcción y ergonomía',
        pruebas: [
          ['Superficie y puntas', 'la sensación al dibujar y una foto de la punta al principio y al final del periodo de pruebas, para enseñar el desgaste.'],
          ['Sesión real', 'una ilustración completa de principio a fin: calor, cables, soporte, postura y uso de los botones.']
        ]
      },
      {
        nombre: 'Software',
        pruebas: [
          ['Software y compatibilidad', 'instalación del driver en Windows, Mac y Linux Mint, botones configurables y aplicaciones con las que funciona bien o da problemas.']
        ]
      }
    ],
    exclusivas: 'Las funciones que solo tiene una tableta, como el gesto de apretar, el giro y la respuesta háptica del Apple Pencil Pro, o los diales y teclas propios de cada marca, las describo, pero no las puntúo. Así la comparativa sigue siendo justa.'
  }
];
