import React, { useState } from 'react';
import { AlertTriangle, Phone, MapPin, Clock, Plus, Edit, Trash2 } from 'lucide-react';
import { EmergencyMedication } from '../types/medication';

interface EmergencyProps {
  emergencyMedications: EmergencyMedication[];
  onAddEmergency: (medication: Omit<EmergencyMedication, 'id'>) => void;
  onEditEmergency: (medication: EmergencyMedication) => void;
  onDeleteEmergency: (id: string) => void;
}

export const Emergency: React.FC<EmergencyProps> = ({ 
  emergencyMedications, 
  onAddEmergency, 
  onEditEmergency, 
  onDeleteEmergency 
}) => {
  const [showForm, setShowForm] = useState(false);
  const [editingMedication, setEditingMedication] = useState<EmergencyMedication | undefined>();

  const [formData, setFormData] = useState({
    name: '',
    purpose: '',
    dosage: '',
    instructions: '',
    location: '',
    expiryDate: '',
    emergencyType: 'other' as const
  });

  const emergencyTypes = {
    'allergic-reaction': 'Allergic Reaction',
    'heart-condition': 'Heart Condition',
    'diabetes': 'Diabetes',
    'asthma': 'Asthma',
    'other': 'Other'
  };

  const getEmergencyColor = (type: string) => {
    switch (type) {
      case 'allergic-reaction': return 'bg-red-100 text-red-800 border-red-200';
      case 'heart-condition': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'diabetes': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'asthma': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-orange-100 text-orange-800 border-orange-200';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingMedication) {
      onEditEmergency({ ...formData, id: editingMedication.id });
    } else {
      onAddEmergency(formData);
    }
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      name: '',
      purpose: '',
      dosage: '',
      instructions: '',
      location: '',
      expiryDate: '',
      emergencyType: 'other'
    });
    setShowForm(false);
    setEditingMedication(undefined);
  };

  const handleEdit = (medication: EmergencyMedication) => {
    setEditingMedication(medication);
    setFormData({
      name: medication.name,
      purpose: medication.purpose,
      dosage: medication.dosage,
      instructions: medication.instructions,
      location: medication.location,
      expiryDate: medication.expiryDate,
      emergencyType: medication.emergencyType
    });
    setShowForm(true);
  };

  const isExpiringSoon = (expiryDate: string) => {
    const expiry = new Date(expiryDate);
    const today = new Date();
    const diffTime = expiry.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 30;
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900 flex items-center">
          <AlertTriangle className="h-6 w-6 mr-2 text-red-600" />
          Emergency Medications
        </h2>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
        >
          <Plus className="h-4 w-4" />
          <span>Add Emergency Med</span>
        </button>
      </div>

      <div className="mb-8 p-4 bg-red-50 border border-red-200 rounded-xl">
        <div className="flex items-start space-x-3">
          <AlertTriangle className="h-5 w-5 text-red-600 mt-0.5" />
          <div>
            <h3 className="font-semibold text-red-900">Emergency Information</h3>
            <p className="text-red-700 text-sm">
              In case of medical emergency, call 911 immediately. Use emergency medications only as prescribed by your healthcare provider.
            </p>
            <div className="mt-2 flex space-x-4">
              <div className="flex items-center space-x-1 text-red-700">
                <Phone className="h-4 w-4" />
                <span className="text-sm">Emergency: 911</span>
              </div>
              <div className="flex items-center space-x-1 text-red-700">
                <Phone className="h-4 w-4" />
                <span className="text-sm">Poison Control: 1-800-222-1222</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {emergencyMedications.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-xl">
          <AlertTriangle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No emergency medications added</h3>
          <p className="text-gray-600">Add your emergency medications for quick access during urgent situations</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {emergencyMedications.map((medication) => (
            <div key={medication.id} className="bg-white rounded-xl shadow-sm border-2 border-red-100 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{medication.name}</h3>
                  <p className="text-gray-600">{medication.purpose}</p>
                </div>
                <span className={`px-2 py-1 text-xs font-medium rounded-md border ${getEmergencyColor(medication.emergencyType)}`}>
                  {emergencyTypes[medication.emergencyType]}
                </span>
              </div>

              <div className="space-y-3">
                <div>
                  <p className="text-sm font-medium text-gray-900">Dosage:</p>
                  <p className="text-sm text-gray-600">{medication.dosage}</p>
                </div>

                <div>
                  <p className="text-sm font-medium text-gray-900">Instructions:</p>
                  <p className="text-sm text-gray-600">{medication.instructions}</p>
                </div>

                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-600">Location: {medication.location}</span>
                </div>

                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-600">
                    Expires: {new Date(medication.expiryDate).toLocaleDateString()}
                    {isExpiringSoon(medication.expiryDate) && (
                      <span className="ml-2 px-2 py-0.5 bg-yellow-100 text-yellow-800 text-xs rounded">
                        Expiring Soon
                      </span>
                    )}
                  </span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-gray-100 flex justify-end space-x-2">
                <button
                  onClick={() => handleEdit(medication)}
                  className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                >
                  <Edit className="h-4 w-4" />
                </button>
                <button
                  onClick={() => onDeleteEmergency(medication.id)}
                  className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-screen overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">
                {editingMedication ? 'Edit Emergency Medication' : 'Add Emergency Medication'}
              </h3>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Medication Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Emergency Type
                  </label>
                  <select
                    value={formData.emergencyType}
                    onChange={(e) => setFormData({ ...formData, emergencyType: e.target.value as any })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                  >
                    {Object.entries(emergencyTypes).map(([value, label]) => (
                      <option key={value} value={value}>{label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Purpose *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., Severe allergic reactions"
                    value={formData.purpose}
                    onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Dosage *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., 0.3mg auto-injector"
                    value={formData.dosage}
                    onChange={(e) => setFormData({ ...formData, dosage: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Location *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., Kitchen drawer, car glove box"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Expiry Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.expiryDate}
                    onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Emergency Instructions *
                </label>
                <textarea
                  rows={4}
                  required
                  value={formData.instructions}
                  onChange={(e) => setFormData({ ...formData, instructions: e.target.value })}
                  placeholder="Detailed instructions for emergency use..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>

              <div className="flex justify-end space-x-4">
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
                >
                  {editingMedication ? 'Update' : 'Add'} Emergency Medication
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};