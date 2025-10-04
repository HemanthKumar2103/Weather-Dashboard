import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import WeatherService from '../services/WeatherService';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const WeatherChart = ({ data }) => {
  if (!data?.list) return null;

  const chartData = data.list.slice(0, 24);
  
  const labels = chartData.map(item => WeatherService.formatTime(item.dt));
  const temperatures = chartData.map(item => item.main.temp);
  const humidity = chartData.map(item => item.main.humidity);

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: '24-Hour Weather Trends',
      },
    },
    scales: {
      y: {
        beginAtZero: false,
      },
      y1: {
        type: 'linear',
        display: true,
        position: 'right',
        grid: {
          drawOnChartArea: false,
        },
      },
    },
  };

  const chartDataConfig = {
    labels,
    datasets: [
      {
        label: 'Temperature (°C)',
        data: temperatures,
        borderColor: 'rgb(255, 99, 132)',
        backgroundColor: 'rgba(255, 99, 132, 0.2)',
        yAxisID: 'y',
      },
      {
        label: 'Humidity (%)',
        data: humidity,
        borderColor: 'rgb(53, 162, 235)',
        backgroundColor: 'rgba(53, 162, 235, 0.2)',
        yAxisID: 'y1',
      },
    ],
  };

  return (
    <div className="weather-chart">
      <Line options={options} data={chartDataConfig} />
    </div>
  );
};

export default WeatherChart;
