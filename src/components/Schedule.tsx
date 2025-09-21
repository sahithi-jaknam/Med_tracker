import React, { useState } from 'react';
import { Clock, CheckCircle, XCircle, AlertCircle, Calendar } from 'lucide-react';
import { Medication, MedicationLog } from '../types/medication';

interface ScheduleProps {
  medications: Medication[];
  logs: MedicationLog[];
  onLogMedication: (medicationId: string, scheduledTime: string, status: 'taken' | 'missed' | 'skipped', notes?: string) => void;
}

export const Schedule: React.FC<ScheduleProps> = ({ medications, logs, onLogMedication }) => {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  
  const getScheduleForDate = (date: string) => {
    const schedule: Array<{
      medication: Medication;
      time: string;
      log?: MedicationLog;
    }> = [];

    medications.forEach(med => {
      if (med.frequency !== 'as-needed') {
        med.times.forEach(time => {
          const log = logs.find(l => 
            l.medicationId === med.id && 
            l.scheduledTime === time &&
            new Date(l.takenAt).toDateString() === new Date(date).toDateString()
          );
          schedule.push({ medication: med, time, log });
        });
      }
    });

    return schedule.sort((a, b) => a.time.localeCompare(b.time));
  };

  const schedule = getScheduleForDate(selectedDate);
  const today = new Date().toISOString().split('T')[0];
  const isToday = selectedDate === today;

  const getStatusIcon = (log?: MedicationLog) => {
    if (!log) {
      return <Clock className="h-5 w-5 text-gray-400" />;
    }
    switch (log.status) {
      case 'taken':
        return <CheckCircle className="h-5 w-5 text-green-600" />;
      case 'missed':
        return <XCircle className="h-5 w-5 text-red-600" />;
      case 'skipped':
        return <AlertCircle className="h-5 w-5 text-yellow-600" />;
      default:
        return <Clock className="h-5 w-5 text-gray-400" />;
    }
  };

  const getStatusColor = (log?: MedicationLog) => {
    if (!log) return 'border-gray-200 bg-white';
    switch (log.status) {
      case 'taken': return 'border-green-200 bg-green-50';
      case 'missed': return 'border-red-200 bg-red-50';
      case 'skipped': return 'border-yellow-200 bg-yellow-50';
      default: return 'border-gray-200 bg-white';
    }
  };

  const handleStatusChange = (medicationId: string, scheduledTime: string, status: 'taken' | 'missed' | 'skipped') => {
    onLogMedication(medicationId, scheduledTime, status);
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900 flex items-center">
          <Calendar className="h-6 w-6 mr-2 text-blue-600" />
          Medication Schedule
        </h2>
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {schedule.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-xl">
          <Clock className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No scheduled medications</h3>
          <p className="text-gray-600">Add medications with scheduled times to see them here</p>
        </div>
      ) : (
        <div className="space-y-4">
          {schedule.map((item, index) => (
            <div key={`${item.medication.id}-${item.time}-${index}`} className={`p-4 rounded-xl border transition-all duration-200 ${getStatusColor(item.log)}`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  {getStatusIcon(item.log)}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{item.medication.name}</h3>
                    <p className="text-gray-600">{item.medication.dosage}</p>
                    <p className="text-sm text-gray-500">Scheduled for {item.time}</p>
                  </div>
                </div>

                {isToday && !item.log && (
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleStatusChange(item.medication.id, item.time, 'taken')}
                      className="px-3 py-1 bg-green-600 text-white text-sm rounded-md hover:bg-green-700 transition-colors"
                    >
                      Taken
                    </button>
                    <button
                      onClick={() => handleStatusChange(item.medication.id, item.time, 'skipped')}
                      className="px-3 py-1 bg-yellow-600 text-white text-sm rounded-md hover:bg-yellow-700 transition-colors"
                    >
                      Skip
                    </button>
                    <button
                      onClick={() => handleStatusChange(item.medication.id, item.time, 'missed')}
                      className="px-3 py-1 bg-red-600 text-white text-sm rounded-md hover:bg-red-700 transition-colors"
                    >
                      Missed
                    </button>
                  </div>
                )}

                {item.log && (
                  <div className="text-right">
                    <span className={`px-2 py-1 text-sm font-medium rounded-md ${
                      item.log.status === 'taken' ? 'bg-green-100 text-green-800' :
                      item.log.status === 'missed' ? 'bg-red-100 text-red-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {item.log.status.charAt(0).toUpperCase() + item.log.status.slice(1)}
                    </span>
                    <p className="text-xs text-gray-500 mt-1">
                      {new Date(item.log.takenAt).toLocaleTimeString()}
                    </p>
                  </div>
                )}
              </div>

              {item.log?.notes && (
                <div className="mt-3 p-2 bg-white rounded border">
                  <p className="text-sm text-gray-600">{item.log.notes}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};