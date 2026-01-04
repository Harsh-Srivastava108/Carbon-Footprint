// src/container/AnalyticsSummary.jsx

import React from 'react';

export default function AnalyticsSummary({ footprintData }) {
  // Calculate the individual contributions
  const electricityCO2 = Number(footprintData?.electricity || 0) * 0.233;
  const transportCO2 = Number(footprintData?.transport || 0) * 0.21;
  const totalCO2 = electricityCO2 + transportCO2;

  // Determine the primary contributor and its percentage
  let insightText = '';
  if (totalCO2 > 0) {
    if (electricityCO2 > transportCO2) {
      const percentage = ((electricityCO2 / totalCO2) * 100).toFixed(0);
      insightText = `Your main contributor is Electricity, making up ${percentage}% of your score.`;
    } else if (transportCO2 > electricityCO2) {
      const percentage = ((transportCO2 / totalCO2) * 100).toFixed(0);
      insightText = `Your main contributor is Transport, making up ${percentage}% of your score.`;
    } else {
      insightText = 'Electricity and Transport are contributing equally to your score.';
    }
  }

  return (
    <div className="summary-card dashboard-card">
      <h3>Key Insight</h3>
      <p>{insightText}</p>
    </div>
  );
}