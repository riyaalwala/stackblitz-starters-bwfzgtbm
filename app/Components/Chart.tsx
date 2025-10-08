"use client";

import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from "recharts";

const data = [
  { month: "Jan", sales2022: 200, sales2023: 250, sales2024: 300 },
  { month: "Feb", sales2022: 220, sales2023: 270, sales2024: 320 },
  { month: "Mar", sales2022: 240, sales2023: 290, sales2024: 340 },
  { month: "Apr", sales2022: 260, sales2023: 310, sales2024: 360 },
  { month: "May", sales2022: 280, sales2023: 330, sales2024: 380 },
  { month: "Jun", sales2022: 300, sales2023: 350, sales2024: 400 },
];

export default function Chart() {
  return (
    <div className="w-full h-[400px] bg-white p-4 rounded shadow">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="sales2022" stroke="#8884d8" />
          <Line type="monotone" dataKey="sales2023" stroke="#82ca9d" />
          <Line type="monotone" dataKey="sales2024" stroke="#ffc658" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}