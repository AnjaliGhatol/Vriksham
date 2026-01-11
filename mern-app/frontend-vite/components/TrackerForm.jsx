// frontend/src/components/TrackerForm.jsx
import { useState } from "react";
import React from "react";
export default function TrackerForm({ onResult }) {
    const [formData, setFormData] = useState({
        electricity_kwh: 100,
        cooking_fuel_kg: 3,
        appliance_usage_hours: 4,
        car_km: 50,
        public_transport_km: 50,
        flight_hours: 0,
        meat_servings_per_week: 2,
        fast_fashion_items_per_year: 1,
        water_liters_per_day: 150,
        showers_per_week: 5,
        waste_kg_per_week: 5,
        recycling_rate_percent: 50,
        car_fuel_type_Diesel: 0,
        car_fuel_type_Electric: 0,
        diet_type_Non_Vegetarian: 1,
        diet_type_Vegan: 0,
    });

    const handleChange = (e) => {
        const value = e.target.type === "checkbox" ? e.target.checked : Number(e.target.value);
        setFormData({...formData, [e.target.name]: value});
    };

    const handleDropdown = (name, value) => {
        if (name === "car_fuel_type") {
            setFormData({
                ...formData,
                car_fuel_type_Diesel: value === "Diesel" ? 1 : 0,
                car_fuel_type_Electric: value === "Electric" ? 1 : 0,
            });
        }
        if (name === "diet_type") {
            setFormData({
                ...formData,
                diet_type_Non_Vegetarian: value === "Non-Vegetarian" ? 1 : 0,
                diet_type_Vegan: value === "Vegan" ? 1 : 0,
            });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await fetch("http://localhost:5000/predict", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formData)
        });
        const data = await res.json();
        onResult(data.carbon_footprint, formData);
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md space-y-6">
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block font-medium">Electricity (kWh)</label>
                    <input type="range" min="50" max="300" value={formData.electricity_kwh} 
                        name="electricity_kwh" onChange={handleChange} className="w-full"/>
                    <span>{formData.electricity_kwh} kWh</span>
                </div>
                <div>
                    <label className="block font-medium">Cooking Fuel (kg)</label>
                    <input type="range" min="0" max="10" value={formData.cooking_fuel_kg} 
                        name="cooking_fuel_kg" onChange={handleChange} className="w-full"/>
                    <span>{formData.cooking_fuel_kg} kg</span>
                </div>

                <div>
                    <label className="block font-medium">Car km/month</label>
                    <input type="range" min="0" max="200" value={formData.car_km} 
                        name="car_km" onChange={handleChange} className="w-full"/>
                    <span>{formData.car_km} km</span>
                </div>
                <div>
                    <label className="block font-medium">Public Transport km/month</label>
                    <input type="range" min="0" max="300" value={formData.public_transport_km} 
                        name="public_transport_km" onChange={handleChange} className="w-full"/>
                    <span>{formData.public_transport_km} km</span>
                </div>

                <div>
                    <label className="block font-medium">Diet Type</label>
                    <select onChange={(e) => handleDropdown("diet_type", e.target.value)} className="w-full border p-2 rounded">
                        <option value="Non-Vegetarian">Non-Vegetarian</option>
                        <option value="Vegetarian">Vegetarian</option>
                        <option value="Vegan">Vegan</option>
                    </select>
                </div>

                <div>
                    <label className="block font-medium">Car Fuel Type</label>
                    <select onChange={(e) => handleDropdown("car_fuel_type", e.target.value)} className="w-full border p-2 rounded">
                        <option value="Petrol">Petrol</option>
                        <option value="Diesel">Diesel</option>
                        <option value="Electric">Electric</option>
                    </select>
                </div>

                <div>
                    <label className="block font-medium">Water liters/day</label>
                    <input type="range" min="50" max="300" value={formData.water_liters_per_day} 
                        name="water_liters_per_day" onChange={handleChange} className="w-full"/>
                    <span>{formData.water_liters_per_day} L</span>
                </div>

                <div>
                    <label className="block font-medium">Waste kg/week</label>
                    <input type="range" min="1" max="10" value={formData.waste_kg_per_week} 
                        name="waste_kg_per_week" onChange={handleChange} className="w-full"/>
                    <span>{formData.waste_kg_per_week} kg</span>
                </div>

            </div>
            <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded w-full">Predict Carbon Footprint</button>
        </form>
    );
}
