import React from 'react';
import { Heart, Plus, AlertTriangle } from 'lucide-react';

interface HeaderProps {
  currentView: string;
  onViewChange: (view: string) => void;
  onAddMedication: () => void;
  emergencyCount: number;
}

export const Header: React.FC<HeaderProps> = ({ currentView, onViewChange, onAddMedication, emergencyCount }) => {
  return (
    <header className="bg-white shadow-sm border-b border-blue-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Heart className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">MedTracker</h1>
              <p className="text-xs text-gray-500">Immediate Care Assistant</p>
            </div>
          </div>
          
          <nav className="flex space-x-1">
            {[
              { id: 'dashboard', label: 'Dashboard' },
              { id: 'medications', label: 'My Meds' },
              { id: 'schedule', label: 'Schedule' },
              { id: 'emergency', label: 'Emergency' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => onViewChange(item.id)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  currentView === item.id
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                }`}
              >
                {item.label}
                {item.id === 'emergency' && emergencyCount > 0 && (
                  <span className="ml-1 px-1.5 py-0.5 bg-red-500 text-white text-xs rounded-full">
                    {emergencyCount}
                  </span>
                )}
              </button>
            ))}
          </nav>
          
          <button
            onClick={onAddMedication}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">Add Medication</span>
          </button>
        </div>
      </div>
    </header>
  );
};