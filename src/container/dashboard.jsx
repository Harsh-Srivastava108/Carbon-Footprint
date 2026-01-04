
import React from 'react';
import DataEntryForm from './DataEntryForm.jsx';
import Recommendations from './Recommendations.jsx'; 
import './Dashboard.css'; 



function getScoreClassName(score) {
   if (!score) return '';
  const scoreNum = parseFloat(score);
  if (scoreNum < 50) return 'score-good';
  if (scoreNum < 150) return 'score-moderate'; 
  return 'score-high'; 
}

export default function Dashboard({ footprintData, footprintScore, handleDataLog }) {
  
  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Carbon Footprint Dashboard</h1>
      </header>
      
      <main className="dashboard-main">
        <section className="dashboard-card data-entry">
          <h2>Log Your Activity</h2>
          <DataEntryForm onLogData={handleDataLog} />
        </section>

        <section className="dashboard-card visualizer">
          <h2>My Footprint</h2>
          {footprintData ? (
            <div className="footprint-results">
              <div className={`score-display ${getScoreClassName(footprintScore)}`}>
                <span>Total Carbon Score:</span>
                <strong>{footprintScore} kg CO2</strong>
              </div>
             <div className="result-item">
                <span>Electricity Usage:</span>
                <span>{footprintData.electricity} kWh</span>
              </div>
              <div className="result-item">
                <span>Weekly Transport:</span>
                <span>{footprintData.transport} Miles</span>
              </div>
            </div>
          ) : (
            <p>Submit the form to see your results.</p>
          )}
        </section>


        <section className="dashboard-card recommendations">
          <h2>AI Recommendations</h2>
          {footprintScore ? (
            <Recommendations score={footprintScore} />
          ) : (
            <p>Submit your data to get personalized recommendations.</p>
          )}
        </section>

          
      </main>
    </div>
  );
}