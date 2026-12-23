import React from 'react';
import { Clock, CheckCircle, UserPlus, UserCheck, AlertCircle } from 'lucide-react';

const activityTypes = {
  enseignant_registered: { icon: UserPlus, color: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-100 dark:bg-blue-900/30' },
  enseignant_approved: { icon: CheckCircle, color: 'text-green-600 dark:text-green-400', bg: 'bg-green-100 dark:bg-green-900/30' },
  admin_registered: { icon: UserCheck, color: 'text-purple-600 dark:text-purple-400', bg: 'bg-purple-100 dark:bg-purple-900/30' },
  admin_approved: { icon: CheckCircle, color: 'text-green-600 dark:text-green-400', bg: 'bg-green-100 dark:bg-green-900/30' },
  alert: { icon: AlertCircle, color: 'text-red-600 dark:text-red-400', bg: 'bg-red-100 dark:bg-red-900/30' }
};

export default function ActivityFeed({ activities = [] }) {
  if (!activities || activities.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500 dark:text-gray-400">
        Aucune activité récente
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {activities.map((activity, index) => {
        const type = activityTypes[activity.type] || activityTypes.alert;
        const Icon = type.icon;

        return (
          <div 
            key={index}
            className="flex items-start gap-4 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <div className={`w-10 h-10 ${type.bg} rounded-full flex items-center justify-center flex-shrink-0`}>
              <Icon className={`w-5 h-5 ${type.color}`} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                {activity.title}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                {activity.description}
              </p>
              <div className="flex items-center gap-1 mt-2 text-xs text-gray-500 dark:text-gray-500">
                <Clock className="w-3 h-3" />
                {activity.time}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}