"use client";

import { createContext, useContext, useEffect, useState } from "react";

const SavedContext = createContext();

export function SavedProvider({ children }) {
  const [saved, setSaved] = useState([]);

  // Load from LocalStorage
  useEffect(() => {
    const stored = localStorage.getItem("savedOpportunities");

    if (stored) {
      setSaved(JSON.parse(stored));
    }
  }, []);

  // Save to LocalStorage
  useEffect(() => {
    localStorage.setItem(
      "savedOpportunities",
      JSON.stringify(saved)
    );
  }, [saved]);

 const toggleSaved = (opportunity) => {
  const exists = saved.some((item) => item.id === opportunity.id);

  if (exists) {
    setSaved(saved.filter((item) => item.id !== opportunity.id));
  } else {
    setSaved([...saved, opportunity]);
  }
};

  const removeOpportunity = (id) => {
    setSaved(saved.filter((item) => item.id !== id));
  };

  const isSaved = (id) => {
    return saved.some((item) => item.id === id);
  };

  return (
    <SavedContext.Provider
     value={{
  saved,
  toggleSaved,
  removeOpportunity,
  isSaved,
}}
    >
      {children}
    </SavedContext.Provider>
  );
}

export function useSaved() {
  return useContext(SavedContext);
}