import React from 'react';
import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from 'lucide-react';

const icons = {
  success: <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />,
  error: <AlertCircle className="w-5 h-5 text-rose-500 shrink-0" />,
  warning: <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />,
  info: <Info className="w-5 h-5 text-indigo-500 shrink-0" />,
};

const backgrounds = {
  success: 'bg-white dark:bg-slate-900 border-emerald-500/30 text-slate-800 dark:text-slate-100 shadow-emerald-500/10',
  error: 'bg-white dark:bg-slate-900 border-rose-500/30 text-slate-800 dark:text-slate-100 shadow-rose-500/10',
  warning: 'bg-white dark:bg-slate-900 border-amber-500/30 text-slate-800 dark:text-slate-100 shadow-amber-500/10',
  info: 'bg-white dark:bg-slate-900 border-indigo-500/30 text-slate-800 dark:text-slate-100 shadow-indigo-500/10',
};

const Toast = ({ id, message, type = 'info', onClose }) => {
  return (
    <div
      role="alert"
      className={`pointer-events-auto flex items-start justify-between gap-3 p-4 rounded-xl border shadow-lg transition-all transform animate-in fade-in slide-in-from-bottom-2 duration-200 ${backgrounds[type] || backgrounds.info}`}
    >
      <div className="flex items-start gap-3">
        {icons[type] || icons.info}
        <p className="text-sm font-medium leading-5">{message}</p>
      </div>
      <button
        onClick={onClose}
        className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors rounded p-1 shrink-0"
        aria-label="Close notification"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};

export default Toast;
