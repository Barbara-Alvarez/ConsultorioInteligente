# Consultorio Inteligente

## Descripción
Proyecto de consultorio inteligente que incluye un frontend interactivo desarrollado con React y TypeScript.

---

##  Configuración del Frontend

### Requisitos
- Node.js (v16 o superior)
- npm (incluido con Node.js)

### Instalación y Ejecución

1. **Navegar a la carpeta del Frontend:**
   ```bash
   cd FrontendInterfaz
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Ejecutar el servidor de desarrollo:**
   ```bash
   npm run dev
   ```

   El frontend estará disponible en `http://localhost:5173` (por defecto con Vite)

4. **Compilar para producción:**
   ```bash
   npm run build
   ```

5. **Previsualizar la compilación de producción:**
   ```bash
   npm run preview
   ```

---

##  Estructura del Proyecto

```
ProgramacionConsultorioInteligente/
├── FrontendInterfaz/          # Aplicación frontend (React + TypeScript)
│   ├── src/
│   │   ├── components/        # Componentes de React
│   │   ├── styles/            # Estilos globales
│   │   ├── guidelines/        # Documentación de directrices
│   │   ├── App.tsx            # Componente principal
│   │   └── main.tsx           # Punto de entrada
│   ├── package.json
│   ├── vite.config.ts
│   └── index.html
├── Arquitectura/              # Documentación de arquitectura
└── ProgramacionConsultorioInteligente.ino  # Código Arduino
```

---

##  Tecnologías Utilizadas

- **React**: Librería de UI
- **TypeScript**: Tipado estático
- **Vite**: Herramienta de construcción rápida
- **UI Components**: Librería de componentes personalizada

---

##  Notas

- El proyecto utiliza Vite para un desarrollo ágil y construcción optimizada
- Los componentes de UI están organizados en la carpeta `src/components/ui/`
- Se incluye soporte para shadcn/ui y componentes personalizados

