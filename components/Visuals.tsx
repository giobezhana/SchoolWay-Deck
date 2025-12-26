
import React from 'react';
import { 
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend, AreaChart, Area
} from 'recharts';
import { MARKET_DATA, TRACTION_DATA } from '../constants';

export const TractionVisual: React.FC = () => {
  return (
    <div className="w-full h-64 mt-6">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={TRACTION_DATA}>
          <defs>
            <linearGradient id="colorBuses" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3DA9FC" stopOpacity={0.4}/>
              <stop offset="95%" stopColor="#3DA9FC" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
          <XAxis 
            dataKey="day" 
            tick={{ fill: '#2E2E2E', fontSize: 12 }} 
            label={{ value: 'Days Since Launch', position: 'insideBottom', offset: -5, fontSize: 12, fill: '#6B7280' }} 
          />
          <YAxis 
            tick={{ fill: '#2E2E2E', fontSize: 12 }} 
            label={{ value: 'Active Buses', angle: -90, position: 'insideLeft', fontSize: 12, fill: '#6B7280' }} 
          />
          <Tooltip 
            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
          />
          <Area type="monotone" dataKey="buses" stroke="#3DA9FC" strokeWidth={3} fillOpacity={1} fill="url(#colorBuses)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export const MarketVisual: React.FC = () => {
  return (
    <div className="w-full h-64 mt-6">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={MARKET_DATA}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={80}
            paddingAngle={5}
            dataKey="value"
          >
            {MARKET_DATA.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip 
             contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
          />
          <Legend verticalAlign="bottom" height={36} iconType="circle" />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};
