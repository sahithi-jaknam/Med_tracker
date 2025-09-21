import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { MedicationList } from './components/MedicationList';
import { MedicationForm } from './components/MedicationForm';
import { Schedule } from './components/Schedule';
import { Emergency } from './components/Emergency';
import { Medication, MedicationLog, EmergencyMedication } from './types/medication';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [showMedicationForm, setShowMedicationForm] = useState(false);
  const [editingMedication, setEditingMedication] = useState<Medication | undefined>();
  
  const [medications, setMedications] = useState<Medication[]>([]);
  const [medicationLogs, setMedicationLogs] = useState<MedicationLog[]>([]);
  const [emergencyMedications, setEmergencyMedications] = useState<EmergencyMedication[]>([]);

  // Load data from localStorage on startup
  useEffect(() => {
    const savedMedications = localStorage.getItem('medications');
    const savedLogs = localStorage.getItem('medicationLogs');
    const savedEmergency = localStorage.getItem('emergencyMedications');

    if (savedMedications) {
      setMedications(JSON.parse(savedMedications));
    }
    if (savedLogs) {
      setMedicationLogs(JSON.parse(savedLogs));
    }
    if (savedEmergency) {
      setEmergencyMedications(JSON.parse(savedEmergency));
    }
  }, []);

  // Save data to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem('medications', JSON.stringify(medications));
  }, [medications]);

  useEffect(() => {
    localStorage.setItem('medicationLogs', JSON.stringify(medicationLogs));
  }, [medicationLogs]);

  useEffect(() => {
    localStorage.setItem('emergencyMedications', JSON.stringify(emergencyMedications));
  }, [emergencyMedications]);

  const handleSaveMedication = (medicationData: Omit<Medication, 'id'>) => {
    if (editingMedication) {
      setMedications(prev => prev.map(med => 
        med.id === editingMedication.id 
          ? { ...medicationData, id: editingMedication.id }
          : med
      ));
    } else {
      const newMedication: Medication = {
        ...medicationData,
        id: Date.now().toString()
      };
      setMedications(prev => [...prev, newMedication]);
    }
    setShowMedicationForm(false);
    setEditingMedication(undefined);
  };

  const handleDeleteMedication = (id: string) => {
    if (confirm('Are you sure you want to delete this medication?')) {
      setMedications(prev => prev.filter(med => med.id !== id));
      setMedicationLogs(prev => prev.filter(log => log.medicationId !== id));
    }
  };

  const handleLogMedication = (medicationId: string, scheduledTime: string, status: 'taken' | 'missed' | 'skipped', notes?: string) => {
    const log: MedicationLog = {
      id: Date.now().toString(),
      medicationId,
      scheduledTime,
      takenAt: new Date().toISOString(),
      status,
      notes
    };
    setMedicationLogs(prev => [...prev, log]);

    // Decrease stock count if medication was taken
    if (status === 'taken') {
      setMedications(prev => prev.map(med => 
        med.id === medicationId && med.stockCount !== undefined
          ? { ...med, stockCount: Math.max(0, med.stockCount - 1) }
          : med
      ));
    }
  };

  const handleAddEmergency = (emergencyData: Omit<EmergencyMedication, 'id'>) => {
    const newEmergency: EmergencyMedication = {
      ...emergencyData,
      id: Date.now().toString()
    };
    setEmergencyMedications(prev => [...prev, newEmergency]);
  };

  const handleEditEmergency = (emergency: EmergencyMedication) => {
    setEmergencyMedications(prev => prev.map(em => 
      em.id === emergency.id ? emergency : em
    ));
  };

  const handleDeleteEmergency = (id: string) => {
    if (confirm('Are you sure you want to delete this emergency medication?')) {
      setEmergencyMedications(prev => prev.filter(em => em.id !== id));
    }
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard medications={medications} logs={medicationLogs} />;
      case 'medications':
        return (
          <MedicationList
            medications={medications}
            onEditMedication={(med) => {
              setEditingMedication(med);
              setShowMedicationForm(true);
            }}
            onDeleteMedication={handleDeleteMedication}
          />
        );
      case 'schedule':
        return (
          <Schedule
            medications={medications}
            logs={medicationLogs}
            onLogMedication={handleLogMedication}
          />
        );
      case 'emergency':
        return (
          <Emergency
            emergencyMedications={emergencyMedications}
            onAddEmergency={handleAddEmergency}
            onEditEmergency={handleEditEmergency}
            onDeleteEmergency={handleDeleteEmergency}
          />
        );
      default:
        return <Dashboard medications={medications} logs={medicationLogs} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        currentView={currentView}
        onViewChange={setCurrentView}
        onAddMedication={() => setShowMedicationForm(true)}
        emergencyCount={emergencyMedications.length}
      />
      
      <main className="max-w-7xl mx-auto">
        {renderCurrentView()}
      </main>

      {showMedicationForm && (
        <MedicationForm
          medication={editingMedication}
          onSave={handleSaveMedication}
          onCancel={() => {
            setShowMedicationForm(false);
            setEditingMedication(undefined);
          }}
        />
      )}
    </div>
  );
}

export default App;