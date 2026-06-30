import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const ReportsContext = createContext(null);

export function ReportsProvider({ children }) {
  const { user } = useAuth();

  // Key reports by user id so each account has its own history
  const storageKey = user ? `malarianet_reports_${user.id}` : null;

  const [reports, setReports] = useState([]);

  // Load reports from localStorage when user changes
  useEffect(() => {
    if (!storageKey) {
      setReports([]);
      return;
    }
    try {
      const stored = localStorage.getItem(storageKey);
      setReports(stored ? JSON.parse(stored) : []);
    } catch {
      setReports([]);
    }
  }, [storageKey]);

  // Persist reports whenever they change
  useEffect(() => {
    if (!storageKey) return;
    localStorage.setItem(storageKey, JSON.stringify(reports));
  }, [reports, storageKey]);

  const addReport = (report) => {
    if (!user) return;
    const newReport = {
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      ...report,
    };
    setReports((prev) => [newReport, ...prev]);
    return newReport;
  };

  const deleteReport = (id) => {
    setReports((prev) => prev.filter((r) => r.id !== id));
  };

  const clearAll = () => setReports([]);

  return (
    <ReportsContext.Provider value={{ reports, addReport, deleteReport, clearAll }}>
      {children}
    </ReportsContext.Provider>
  );
}

export function useReports() {
  return useContext(ReportsContext);
}
