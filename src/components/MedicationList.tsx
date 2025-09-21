import React from 'react';
import { Pill, Clock, AlertTriangle, Package, Edit, Trash2 } from 'lucide-react';
import { Medication } from '../types/medication';

interface MedicationListProps {
  medications: Medication[];
  onEditMedication: (medication: Medication) => void;
  onDeleteMedication: (id: string) => void;
}

export const MedicationList: React.FC<MedicationListProps> = ({ 
  medications, 
  onEditMedication, 
  onDeleteMedication 
}) => {
  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'prescription': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'over-counter': return 'bg-green-100 text-green-800 border-green-200';
      case 'supplement': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'emergency': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getFrequencyText = (frequency: string) => {
    switch (frequency) {
      case 'once': return 'Once daily';
      case 'twice': return 'Twice daily';
      case 'three-times': return '3 times daily';
      case 'four-times': return '4 times daily';
      case 'as-needed': return 'As needed';
      default: return frequency;
    }
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">My Medications</h2>
        <p className="text-gray-600">{medications.length} medications</p>
      </div>

      {medications.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-xl">
          <Pill className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No medications added yet</h3>
          <p className="text-gray-600">Click "Add Medication" to get started</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {medications.map((medication) => (
            <div key={medication.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Pill className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{medication.name}</h3>
                    <p className="text-gray-600">{medication.dosage}</p>
                  </div>
                </div>
                <span className={`px-2 py-1 text-xs font-medium rounded-md border ${getCategoryColor(medication.category)}`}>
                  {medication.category.replace('-', ' ')}
                </span>
              </div>

              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-600">{getFrequencyText(medication.frequency)}</span>
                  {medication.times.length > 0 && (
                    <span className="text-sm text-gray-500">
                      • {medication.times.join(', ')}
                    </span>
                  )}
                </div>

                {medication.stockCount !== undefined && (
                  <div className="flex items-center space-x-2">
                    <Package className="h-4 w-4 text-gray-400" />
                    <span className="text-sm text-gray-600">
                      Stock: {medication.stockCount} remaining
                      {medication.lowStockThreshold && medication.stockCount <= medication.lowStockThreshold && (
                        <span className="ml-2 text-red-500 font-medium">Low Stock!</span>
                      )}
                    </span>
                  </div>
                )}

                {medication.notes && (
                  <p className="text-sm text-gray-600 bg-gray-50 p-2 rounded">{medication.notes}</p>
                )}

                {medication.sideEffects && medication.sideEffects.length > 0 && (
                  <div className="flex items-start space-x-2">
                    <AlertTriangle className="h-4 w-4 text-yellow-500 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-600">Side effects:</p>
                      <p className="text-sm text-gray-500">{medication.sideEffects.join(', ')}</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center">
                <div className="text-xs text-gray-500">
                  Started: {new Date(medication.startDate).toLocaleDateString()}
                  {medication.endDate && (
                    <span className="ml-2">
                      Ends: {new Date(medication.endDate).toLocaleDateString()}
                    </span>
                  )}
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => onEditMedication(medication)}
                    className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                  >
                    <Edit className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => onDeleteMedication(medication.id)}
                    className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};