import React from 'react';
import ReactDOM from 'react-dom/client';
import BoxGame from './BoxGame';
import './index.css'; // optional: for styling

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BoxGame />
  </React.StrictMode>
);