// src/container/Analytics.jsx

import React from 'react';
import { Bar, Pie } from 'react-chartjs-2';
import AnalyticsSummary from './AnalyticsSummary.jsx';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';
import './Analytics.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

export default function Analytics({ footprintData, footprintScore }) {

  const barChartData = {
    labels: ['Electricity', 'Transport'],
    datasets: [
      {
        label: 'CO2 Contribution (kg)',
        data: [
          (Number(footprintData?.electricity || 0) * 0.233).toFixed(2),
          (Number(footprintData?.transport || 0) * 0.21).toFixed(2),
        ],
        backgroundColor: [
          'rgba(255, 99, 132, 0.5)',
          'rgba(54, 162, 235, 0.5)',
        ],
        borderColor: [
          'rgba(255, 99, 132, 1)',
          'rgba(54, 162, 235, 1)',
        ],
        borderWidth: 1,
      },
    ],
  };

  const pieChartData = {
    labels: ['Electricity', 'Transport'],
    datasets: [
      {
        label: 'CO2 Contribution',
        data: [
          (Number(footprintData?.electricity || 0) * 0.233).toFixed(2),
          (Number(footprintData?.transport || 0) * 0.21).toFixed(2),
        ],
        backgroundColor: [
          'rgba(255, 99, 132, 0.5)',
          'rgba(54, 162, 235, 0.5)',
        ],
        borderColor: [
          'rgba(255, 99, 132, 1)',
          'rgba(54, 162, 235, 1)',
        ],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="analytics-page"> 
      <h1>Analytics</h1>
      {footprintScore ? (
        <> 
          <AnalyticsSummary footprintData={footprintData} />
        <div className="charts-container">
          <div className="chart-wrapper">
            <h3>Breakdown by Amount</h3>
            <Bar data={barChartData} />
          </div>
          <div className="chart-wrapper">
            <h3>Breakdown by Percentage</h3>
            <Pie data={pieChartData} />
          </div>
        </div>
        </>
      ) : (
        <div className="empty-state">
          <h2>No Data to Display</h2>
          <p>Log your activity on the Dashboard page to get started and see your analytics.</p>
        </div>
      )}
    </div>
  );
}