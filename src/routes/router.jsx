// filepath: c:\Users\tavov\OneDrive\Desktop\nuew\front-end\src\routes\router.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Index from '../Pages';
function RouterComponent() {
  return (
    <Routes>
      <Route path="/" element={<Index />} /> {/* Nueva ruta */}
    </Routes>
  );
}

export default RouterComponent;