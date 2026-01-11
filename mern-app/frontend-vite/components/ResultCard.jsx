// frontend/src/components/ResultCard.jsx
import React from "react";
import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip } from 'chart.js';
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip);

export default function ResultCard({ result, formData }) {
    const labels = ["Electricity", "Cooking Fuel", "Car Travel", "Public Transport", "Meat", "Water", "Waste"];
    const values = [
        formData.electricity_kwh * 0.7,
        formData.cooking_fuel_kg * 2.5,
        formData.car_km * (formData.car_fuel_type_Diesel ? 2.68 : formData.car_fuel_type_Electric ? 0.2 : 2.31),
        formData.public_transport_km * 0.1,
        formData.meat_servings_per_week * 0.2 * 27,
        formData.water_liters_per_day * 0.0003 * 30,
        formData.waste_kg_per_week * 1
    ];

    const data = {
        labels,
        datasets: [
            {
                label: 'CO₂ Contribution (kg/month)',
                data: values,
                backgroundColor: 'rgba(34,197,94,0.7)',
            },
        ],
    };

    return (
        <div className="mt-6 bg-green-50 p-6 rounded shadow-md text-center">
            <h2 className="text-2xl font-bold">Estimated Carbon Footprint</h2>
            <p className="text-3xl mt-2 font-semibold">{result} kg CO₂/month</p>
            <div className="mt-6">
                <Bar data={data} options={{ responsive: true, plugins: { legend: { display: false } } }} />
            </div>
        </div>
    );
}
