import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
// import App from './App';
import reportWebVitals from './reportWebVitals';
import MyForm from './components/MyForm';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <>
  <MyForm />
  </>
);

reportWebVitals();