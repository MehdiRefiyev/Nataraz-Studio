import React from 'react';
import './App.css';
import { DataProvider } from './api-context/DataContext';
import AppRoutes from './routes/AppRoutes';

function App() {
  return (
    <DataProvider>
        <div className="appContainer">
          <AppRoutes />
        </div>
    </DataProvider>
  );
}

export default App;
