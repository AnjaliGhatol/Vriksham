import React, { useState } from "react";

export function CarbonTracker() {
  // Dummy state to simulate backend data
  const [carbonEntries, setCarbonEntries] = useState([]);
  const [carbonStats, setCarbonStats] = useState({
    totalCarbon: 0,
    monthlyCarbon: 0,
    entriesCount: 0
  });

  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    category: "",
    activity: "",
    amount: 0,
    carbonValue: 0
  });

  const categories = [
    {
      name: "Transportation",
      activities: [
        { name: "Car (per km)", factor: 0.21 },
        { name: "Bus (per km)", factor: 0.08 },
        { name: "Flight (per km)", factor: 0.25 }
      ]
    },
    {
      name: "Energy",
      activities: [
        { name: "Electricity (per kWh)", factor: 0.5 },
        { name: "Gas (per m³)", factor: 2.0 }
      ]
    },
    {
      name: "Food",
      activities: [
        { name: "Beef (per kg)", factor: 27.0 },
        { name: "Chicken (per kg)", factor: 6.9 },
        { name: "Vegetables (per kg)", factor: 2.0 }
      ]
    }
  ];

  const handleAddEntry = () => {
    const newEntry = {
      ...formData,
      _id: Date.now(),
      date: new Date()
    };
    const updatedEntries = [newEntry, ...carbonEntries];
    setCarbonEntries(updatedEntries);

    // Update stats
    const totalCarbon = updatedEntries.reduce((sum, e) => sum + e.carbonValue, 0);
    const monthlyCarbon = updatedEntries
      .filter(e => new Date(e.date).getMonth() === new Date().getMonth())
      .reduce((sum, e) => sum + e.carbonValue, 0);

    setCarbonStats({
      totalCarbon,
      monthlyCarbon,
      entriesCount: updatedEntries.length
    });

    setShowAddForm(false);
    setFormData({ category: "", activity: "", amount: 0, carbonValue: 0 });
  };

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Carbon Footprint Tracker
          </h1>
          <p className="text-gray-600">
            Monitor and reduce your environmental impact
          </p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg"
        >
          Add Entry
        </button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-lg p-6 text-center">
          <div className="text-3xl font-bold text-red-600 mb-2">
            {carbonStats.totalCarbon.toFixed(1)}
          </div>
          <p className="text-gray-600">Total CO₂ (kg)</p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6 text-center">
          <div className="text-3xl font-bold text-orange-600 mb-2">
            {carbonStats.monthlyCarbon.toFixed(1)}
          </div>
          <p className="text-gray-600">This Month (kg)</p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6 text-center">
          <div className="text-3xl font-bold text-blue-600 mb-2">
            {carbonStats.entriesCount}
          </div>
          <p className="text-gray-600">Total Entries</p>
        </div>
      </div>

      {/* Add Entry Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <h3 className="text-xl font-semibold mb-4">Add Carbon Entry</h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Category
                </label>
                <select
                  value={formData.category}
                  onChange={(e) =>
                    setFormData(prev => ({ ...prev, category: e.target.value, activity: "" }))
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
                  <option value="">Select category</option>
                  {categories.map(cat => (
                    <option key={cat.name} value={cat.name}>{cat.name}</option>
                  ))}
                </select>
              </div>

              {formData.category && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Activity
                  </label>
                  <select
                    value={formData.activity}
                    onChange={(e) => {
                      const activity = e.target.value;
                      const categoryData = categories.find(c => c.name === formData.category);
                      const activityData = categoryData?.activities.find(a => a.name === activity);
                      setFormData(prev => ({ 
                        ...prev, 
                        activity,
                        carbonValue: activityData ? prev.amount * activityData.factor : 0
                      }));
                    }}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    <option value="">Select activity</option>
                    {categories.find(c => c.name === formData.category)?.activities.map(a => (
                      <option key={a.name} value={a.name}>{a.name}</option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Amount
                </label>
                <input
                  type="number"
                  value={formData.amount}
                  onChange={(e) => {
                    const amount = parseFloat(e.target.value) || 0;
                    const categoryData = categories.find(c => c.name === formData.category);
                    const activityData = categoryData?.activities.find(a => a.name === formData.activity);
                    setFormData(prev => ({ 
                      ...prev, 
                      amount,
                      carbonValue: activityData ? amount * activityData.factor : 0
                    }));
                  }}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="Enter amount"
                />
              </div>

              {formData.carbonValue > 0 && (
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-sm text-gray-600">
                    Estimated CO₂: <span className="font-semibold">{formData.carbonValue.toFixed(2)} kg</span>
                  </p>
                </div>
              )}
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowAddForm(false)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleAddEntry}
                disabled={!formData.category || !formData.activity || formData.amount <= 0}
                className="flex-1 bg-green-500 hover:bg-green-600 disabled:bg-gray-300 text-white px-4 py-2 rounded-lg"
              >
                Add Entry
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Recent Entries */}
      <div className="bg-white rounded-xl shadow-lg p-6 mt-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Recent Entries</h2>
        {carbonEntries.length > 0 ? (
          <div className="space-y-3">
            {carbonEntries.slice(0, 10).map(entry => (
              <div key={entry._id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-800">{entry.activity}</p>
                  <p className="text-sm text-gray-600">{entry.category} • {entry.amount} units</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-red-600">{entry.carbonValue.toFixed(2)} kg CO₂</p>
                  <p className="text-xs text-gray-500">{new Date(entry.date).toLocaleDateString()}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            <div className="text-4xl mb-2">📊</div>
            <p>No entries yet. Start tracking your carbon footprint!</p>
          </div>
        )}
      </div>
    </div>
  );
}
