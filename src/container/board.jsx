import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Profiles from './profiles.jsx';

const mockApi = {
  getLeaderboard: () => {
    return new Promise(async (resolve) => {
      const { Leaderboard } = await import('./database.js');
      setTimeout(() => {
        // The API "responds" with the leaderboard data
        resolve({ data: Leaderboard });
      }, 500); // Simulate network delay
    });
  }
};

const fetchLeaderboardData = () => {
  return new Promise(async (resolve) => {
    // Dynamically import the database to simulate a fetch
    const { Leaderboard } = await import('./database.js'); 
    setTimeout(() => {
      resolve(Leaderboard);
    }, 1000); // Simulate a 1-second network delay
  });
};

export default function Board() {

    const [period, setPeriod] = useState(0);
    const [leaderboardData, setLeaderboardData] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

   useEffect(() => {
    const fetchAndSetData = async () => {
      setIsLoading(true);
      const response = await mockApi.getLeaderboard();
      setLeaderboardData(response.data);
      setIsLoading(false);
    };

    fetchAndSetData();
  }, []); 


  const handleClick = (e) => {
     
    setPeriod(e.target.dataset.id)
  }

  return (
    <div className="board">
        <h1 className='leaderboard'>Leaderboard</h1>

        <div className="duration">
            <button onClick={handleClick} data-id='7'>7 Days</button>
            <button onClick={handleClick} data-id='30'>30 Days</button>
            <button onClick={handleClick} data-id='0'>All-Time</button>
        </div>

        {isLoading ? (
        <p>Loading...</p>
      ) : (
        <Profiles Leaderboard={between(leaderboardData, period)} />
      )}

    </div>
  )
}



function between(data, between){
    const today = new Date();
    const previous = new Date(today);
    previous.setDate(previous.getDate() - (between + 1));

    let filter = data.filter(val => {
        let userDate = new Date(val.dt);
        if (between == 0) return val;
        return previous <= userDate && today >= userDate;
    })

    return filter.sort((a, b) => b.score - a.score);

}