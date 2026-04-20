import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import PatientList from './components/PatientList';
import PatientForm from './components/PatientForm';
import PatientDetail from './components/PatientDetail';
import DiagnosisPage from './components/DiagnosisPage';
import ResultsList from './components/ResultsList';
import DiagnosisResultPage from './components/DiagnosisResultPage';

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<PatientList />} />
          <Route path="/patients/new" element={<PatientForm />} />
          <Route path="/patients/:id" element={<PatientDetail />} />
          <Route path="/patients/:id/edit" element={<PatientForm />} />
          <Route path="/diagnosis" element={<DiagnosisPage />} />
          <Route path="/results" element={<ResultsList />} />
          <Route path="/results/:id" element={<DiagnosisResultPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
