import React, { useState, useEffect } from 'react';

const LiveClock = ({ timezone, cityName }) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const getLocalTime = () => {
    if (!timezone) return time.toLocaleTimeString();
    
    // Convert timezone offset from seconds to milliseconds and adjust
    const utc = time.getTime() + (time.getTimezoneOffset() * 60000);
    const localTime = new Date(utc + (timezone * 1000));
    
    return localTime.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    });
  };

  const getLocalDate = () => {
    if (!timezone) return time.toLocaleDateString();
    
    const utc = time.getTime() + (time.getTimezoneOffset() * 60000);
    const localTime = new Date(utc + (timezone * 1000));
    
    return localTime.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="live-clock">
      <div className="clock-time">{getLocalTime()}</div>
      <div className="clock-date">{getLocalDate()}</div>
      {cityName && <div className="clock-location">📍 {cityName}</div>}
    </div>
  );
};

export default LiveClock;
