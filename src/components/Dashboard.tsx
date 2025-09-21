import React from 'react';
import { Clock, CheckCircle, AlertCircle, Package, TrendingUp } from 'lucide-react';
import { Medication, MedicationLog } from '../types/medication';

interface DashboardProps {
  medications: Medication[];
  logs: MedicationLog[];
}

export const Dashboard: React.FC<DashboardProps> = ({ medications, logs }) => {
  const today = new Date().toDateString();
  const todayLogs = logs.filter(log => new Date(log.takenAt).toDateString() === today);
  
  const takenToday = todayLogs.filter(log => log.status === 'taken').length;
  const missedToday = todayLogs.filter(log => log.status === 'missed').length;
  const totalDueToday = medications.reduce((acc, med) => acc + med.times.length, 0);
  
  const lowStockMeds = medications.filter(med => 
    med.stockCount !== undefined && 
    med.lowStockThreshold !== undefined && 
    med.stockCount <= med.lowStockThreshold
  );

  const adherenceRate = totalDueToday > 0 ? Math.round((takenToday / totalDueToday) * 100) : 0;

  const stats = [
    {
      title: 'Taken Today',
      value: takenToday,
      icon: CheckCircle,
      color: 'text-green-600',
      bg: 'bg-green-50',
      border: 'border-green-200'
    },
    {
      title: 'Missed Today',
      value: missedToday,
      icon: AlertCircle,
      color: 'text-red-600',
      bg: 'bg-red-50',
      border: 'border-red-200'
    },
    {
      title: 'Adherence Rate',
      value: `${adherenceRate}%`,
      icon: TrendingUp,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
      border: 'border-blue-200'
    },
    {
      title: 'Low Stock',
      value: lowStockMeds.length,
      icon: Package,
      color: 'text-yellow-600',
      bg: 'bg-yellow-50',
      border: 'border-yellow-200'
    }
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Dashboard</h2>
        <p className="text-gray-600">Today, {new Date().toLocaleDateString()}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.title} className={`p-6 rounded-xl border-2 ${stat.bg} ${stat.border} transition-transform hover:scale-105`}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
              </div>
              <stat.icon className={`h-8 w-8 ${stat.color}`} />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Clock className="h-5 w-5 mr-2 text-blue-600" />
            Today's Schedule
          </h3>
          <div className="space-y-3">
            {medications.slice(0, 5).map((med) => (
              <div key={med.id} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
                <div>
                  <p className="font-medium text-gray-900">{med.name}</p>
                  <p className="text-sm text-gray-600">{med.dosage}</p>
                </div>
                <div className="text-sm text-gray-500">
                  {med.times.join(', ')}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Package className="h-5 w-5 mr-2 text-yellow-600" />
            Stock Alerts
          </h3>
          <div className="space-y-3">
            {lowStockMeds.length === 0 ? (
              <p className="text-gray-500 text-center py-4">All medications are well-stocked</p>
            ) : (
              lowStockMeds.map((med) => (
                <div key={med.id} className="flex items-center justify-between p-3 rounded-lg bg-yellow-50 border border-yellow-200">
                  <div>
                    <p className="font-medium text-gray-900">{med.name}</p>
                    <p className="text-sm text-gray-600">{med.dosage}</p>
                  </div>
                  <div className="text-sm text-yellow-700 font-medium">
                    {med.stockCount} left
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-xl border border-blue-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Daily Progress</h3>
        <div className="flex items-center space-x-4">
          <div className="flex-1">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Medications taken</span>
              <span>{takenToday}/{totalDueToday}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-green-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${adherenceRate}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};