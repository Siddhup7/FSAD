import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { IssueProvider } from './IssueContext';
import './theme.css';
import './index.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <IssueProvider>
    <App />
  </IssueProvider>
);