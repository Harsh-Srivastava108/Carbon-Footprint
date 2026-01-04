import React from 'react';

export default function Recommendations({ score }) {
  
  const scoreNum = parseFloat(score);

  if (scoreNum < 50) {
    return (
      <div>
        <h4>Great Job!</h4>
        <p>Your carbon footprint is low. Keep up the great work with these habits:</p>
        <ul>
          <li>Continue using energy-efficient appliances.</li>
          <li>Prioritize walking, biking, or public transport.</li>
        </ul>
      </div>
    );
  } else if (scoreNum < 150) {
    // Moderate Score
    return (
      <div>
        <h4>Good Start!</h4>
        <p>Here are a few tips to reduce your footprint further:</p>
        <ul>
          <li>Try reducing meat consumption once or twice a week.</li>
          <li>Unplug electronics when not in use to avoid phantom power draw.</li>
        </ul>
      </div>
    );
  } else {
    // High Score
    return (
      <div>
        <h4>Room for Improvement</h4>
        <p>Here are some high-impact areas to focus on:</p>
        <ul>
          <li>Look into switching to a renewable energy provider if available.</li>
          <li>Consider carpooling or combining trips to reduce fuel consumption.</li>
        </ul>
      </div>
    );
  }
}