"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { opportunities as demoData } from "@/data/opportunities";

const OpportunityContext = createContext();

export function OpportunityProvider({ children }) {
  const [opportunities, setOpportunities] = useState([]);

  useEffect(() => {
    const stored =
      JSON.parse(localStorage.getItem("userOpportunities")) || [];

    setOpportunities([...demoData, ...stored]);
  }, []);

  useEffect(() => {
    const userData = opportunities.filter(
      (item) => !demoData.some((demo) => demo.id === item.id)
    );

    localStorage.setItem(
      "userOpportunities",
      JSON.stringify(userData)
    );
  }, [opportunities]);

  const addOpportunity = (newOpportunity) => {
    setOpportunities((prev) => [...prev, newOpportunity]);
  };

  const updateOpportunity = (updatedOpportunity) => {
    setOpportunities((prev) =>
      prev.map((item) =>
        item.id === updatedOpportunity.id ? updatedOpportunity : item
      )
    );
  };

  const deleteOpportunity = (id) => {
    setOpportunities((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  const getOpportunity = (id) => {
    return opportunities.find((item) => item.id === id);
  };

  return (
    <OpportunityContext.Provider
      value={{
        opportunities,
        addOpportunity,
        updateOpportunity,
        deleteOpportunity,
        getOpportunity,
      }}
    >
      {children}
    </OpportunityContext.Provider>
  );
}

export function useOpportunities() {
  return useContext(OpportunityContext);
}