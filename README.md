# Blockly React - Multi-Workspace Visual Programming

Aplikasi pembelajaran coding visual berbasis React dengan Google Blockly v12 dan TypeScript. Mendukung multiple workspaces dengan React Router.

## Fitur

### 🎯 Core Features
- **Multiple Workspaces**: Buat dan kelola beberapa workspace terpisah
- **React Router Integration**: Navigasi antar workspace dengan URL routing
- **TypeScript Support**: Full type safety dengan TypeScript
- **Modern React Hooks**: Custom hooks untuk Blockly integration
- **Real-time Code Generation**: Lihat kode JavaScript yang dihasilkan secara real-time
- **Interactive Console**: Jalankan kode dan lihat output langsung

### 📦 Blocks Available
- **Perintah**: print, wait, clear
- **Logika**: if, if-else, perbandingan, operator logika
- **Perulangan**: for, while, repeat
- **Matematika**: operasi aritmatika, random numbers
- **Teks**: string manipulation
- **Variabel**: deklarasi dan assignment

## Instalasi & Setup

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

Aplikasi akan berjalan di `http://localhost:5173`

## Struktur Project

```
blockly-react/
├── src/
│   ├── blocks/           # Blockly custom blocks & generators
│   ├── components/       # React components
│   │   ├── BlocklyWorkspace/
│   │   ├── CodeViewer/
│   │   ├── ConsoleOutput/
│   │   └── ControlPanel/
│   ├── hooks/           # Custom React hooks
│   │   └── useBlockly.ts
│   ├── pages/           # Page components
│   │   ├── HomePage.tsx
│   │   └── WorkspacePage.tsx
│   ├── utils/           # Utility functions
│   └── App.tsx          # Main app with routing
```

## Penggunaan

### Home Page
- Pilih workspace yang ada atau buat workspace baru
- Setiap workspace memiliki URL unik (`/workspace/1`, `/workspace/2`, dll)

### Workspace Features
1. **Run Code**: Eksekusi kode yang dihasilkan
2. **Clear Output**: Bersihkan console output
3. **Show/Hide Code**: Toggle tampilan kode JavaScript
4. **Auto-save**: Workspace state tersimpan otomatis

### Custom Hook: useBlockly

```typescript
const {
  blocklyDivRef,    // Ref untuk Blockly div
  workspace,        // Blockly workspace instance
  code,            // Generated JavaScript code
  isLoading,       // Loading state
  saveWorkspace,   // Save workspace state
  loadWorkspace,   // Load workspace state
  clearWorkspace,  // Clear all blocks
} = useBlockly({
  toolboxConfig,
  workspaceId,
});
```

## Teknologi

- **React 18** dengan TypeScript
- **Vite** untuk bundling dan dev server
- **React Router v6** untuk routing
- **Blockly v12** untuk visual programming
- **CSS Modules** untuk component styling

## Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## Customization

### Menambah Block Baru

1. Define block di `src/blocks/customBlocks.ts`
2. Add generator di `src/blocks/generators.ts`
3. Update toolbox di `src/utils/toolboxConfig.ts`

### Styling

Setiap component memiliki CSS file sendiri untuk easy customization.

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## License

MIT