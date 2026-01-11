// ClimateData.jsx
import React, { useState } from 'react';

const ClimateData = () => {
  const [selectedRegion, setSelectedRegion] = useState('punjab');
  const [selectedTimeframe, setSelectedTimeframe] = useState('current');
  const [activeMetric, setActiveMetric] = useState('temperature');

  // Climate data for Punjab and India
  const climateData = {
    punjab: {
      name: "Punjab",
      coordinates: "30.7333°N, 76.7794°E",
      area: "50,362 km²",
      population: "27.7 million",
      current: {
        temperature: {
          current: 32,
          min: 28,
          max: 38,
          trend: "+1.2°C since 1990",
          status: "rising",
          unit: "°C"
        },
        rainfall: {
          current: 650,
          annual: 650,
          monsoon: 480,
          trend: "-15% since 1990",
          status: "declining",
          unit: "mm"
        },
        airQuality: {
          current: 156,
          pm25: 89,
          pm10: 142,
          trend: "Moderate to Poor",
          status: "concerning",
          unit: "AQI"
        },
        humidity: {
          current: 68,
          min: 45,
          max: 85,
          trend: "Stable",
          status: "normal",
          unit: "%"
        }
      },
      historical: {
        temperature: [
          { year: 1990, value: 30.8 },
          { year: 1995, value: 31.2 },
          { year: 2000, value: 31.5 },
          { year: 2005, value: 31.8 },
          { year: 2010, value: 32.1 },
          { year: 2015, value: 32.4 },
          { year: 2020, value: 32.8 },
          { year: 2023, value: 33.0 }
        ],
        rainfall: [
          { year: 1990, value: 760 },
          { year: 1995, value: 720 },
          { year: 2000, value: 690 },
          { year: 2005, value: 675 },
          { year: 2010, value: 665 },
          { year: 2015, value: 650 },
          { year: 2020, value: 645 },
          { year: 2023, value: 650 }
        ]
      },
      risks: [
        {
          type: "Heat Waves",
          severity: "High",
          impact: "Agriculture, Health",
          frequency: "Increasing"
        },
        {
          type: "Water Scarcity",
          severity: "Critical",
          impact: "Agriculture, Urban Supply",
          frequency: "Chronic"
        },
        {
          type: "Air Pollution",
          severity: "Severe",
          impact: "Health, Visibility",
          frequency: "Year-round"
        },
        {
          type: "Crop Failure",
          severity: "Medium",
          impact: "Food Security, Economy",
          frequency: "Seasonal"
        }
      ]
    },
    india: {
      name: "India",
      coordinates: "20.5937°N, 78.9629°E",
      area: "3.287 million km²",
      population: "1.4 billion",
      current: {
        temperature: {
          current: 28,
          min: 25,
          max: 35,
          trend: "+0.8°C since 1990",
          status: "rising",
          unit: "°C"
        },
        rainfall: {
          current: 1200,
          annual: 1200,
          monsoon: 850,
          trend: "-8% since 1990",
          status: "variable",
          unit: "mm"
        },
        airQuality: {
          current: 134,
          pm25: 67,
          pm10: 118,
          trend: "Moderate",
          status: "concerning",
          unit: "AQI"
        },
        humidity: {
          current: 72,
          min: 35,
          max: 90,
          trend: "Variable by region",
          status: "normal",
          unit: "%"
        }
      },
      historical: {
        temperature: [
          { year: 1990, value: 27.2 },
          { year: 1995, value: 27.4 },
          { year: 2000, value: 27.6 },
          { year: 2005, value: 27.8 },
          { year: 2010, value: 27.9 },
          { year: 2015, value: 28.1 },
          { year: 2020, value: 28.3 },
          { year: 2023, value: 28.0 }
        ],
        rainfall: [
          { year: 1990, value: 1300 },
          { year: 1995, value: 1280 },
          { year: 2000, value: 1250 },
          { year: 2005, value: 1220 },
          { year: 2010, value: 1200 },
          { year: 2015, value: 1190 },
          { year: 2020, value: 1185 },
          { year: 2023, value: 1200 }
        ]
      },
      risks: [
        {
          type: "Monsoon Variability",
          severity: "High",
          impact: "Agriculture, Water Security",
          frequency: "Annual"
        },
        {
          type: "Coastal Flooding",
          severity: "High",
          impact: "Coastal Cities, Migration",
          frequency: "Increasing"
        },
        {
          type: "Extreme Heat",
          severity: "Critical",
          impact: "Health, Energy, Labor",
          frequency: "Increasing"
        },
        {
          type: "Glacier Melt",
          severity: "Long-term Critical",
          impact: "Water Security, Rivers",
          frequency: "Continuous"
        }
      ]
    }
  };

  const currentData = climateData[selectedRegion];

  const getStatusColor = (status) => {
    switch (status) {
      case 'rising': return '#ef4444';
      case 'declining': return '#f97316';
      case 'concerning': return '#dc2626';
      case 'normal': return '#10b981';
      case 'variable': return '#3b82f6';
      default: return '#6b7280';
    }
  };

  const getSeverityColor = (severity) => {
    if (severity.includes('Critical')) return '#dc2626';
    if (severity === 'Severe') return '#ef4444';
    if (severity === 'High') return '#f97316';
    if (severity === 'Medium') return '#eab308';
    return '#10b981';
  };

  const renderMetricCard = (title, data, icon) => (
    <div 
      style={{
        backgroundColor: '#ffffff',
        borderRadius: '12px',
        padding: '20px',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
        border: activeMetric === title.toLowerCase() ? '2px solid #3b82f6' : '2px solid transparent',
        cursor: 'pointer',
        transition: 'all 0.3s'
      }}
      onClick={() => setActiveMetric(title.toLowerCase())}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
        <div>
          <h3 style={{ fontSize: '1rem', fontWeight: '600', color: '#374151', marginBottom: '4px' }}>{title}</h3>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
            <span style={{ fontSize: '2rem', fontWeight: 'bold', color: '#1f2937' }}>
              {data.current}
            </span>
            <span style={{ fontSize: '0.875rem', color: '#6b7280' }}>{data.unit}</span>
          </div>
        </div>
        <span style={{ fontSize: '2rem' }}>{icon}</span>
      </div>
      
      <div style={{ marginBottom: '8px' }}>
        <span style={{ 
          fontSize: '0.875rem', 
          color: getStatusColor(data.status),
          fontWeight: '500'
        }}>
          {data.trend}
        </span>
      </div>
      
      {data.min !== undefined && (
        <div style={{ display: 'flex', gap: '16px', fontSize: '0.875rem', color: '#6b7280' }}>
          <span>Min: {data.min}{data.unit}</span>
          <span>Max: {data.max}{data.unit}</span>
        </div>
      )}
    </div>
  );

  const renderChart = () => {
    const data = currentData.historical[activeMetric === 'temperature' ? 'temperature' : 'rainfall'];
    const maxValue = Math.max(...data.map(d => d.value));
    const minValue = Math.min(...data.map(d => d.value));
    const range = maxValue - minValue;
    
    return (
      <div style={{ backgroundColor: '#ffffff', borderRadius: '12px', padding: '24px', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)' }}>
        <h3 style={{ fontSize: '1.25rem', fontWeight: '600', color: '#1f2937', marginBottom: '20px' }}>
          {activeMetric === 'temperature' ? 'Temperature' : 'Rainfall'} Trend (1990-2023)
        </h3>
        
        <div style={{ position: 'relative', height: '300px', display: 'flex', alignItems: 'end', gap: '8px', paddingTop: '20px' }}>
          {data.map((item, index) => {
            const height = ((item.value - minValue) / range) * 250 + 30;
            const isLatest = index === data.length - 1;
            
            return (
              <div key={item.year} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div
                  style={{
                    height: `${height}px`,
                    backgroundColor: isLatest ? '#3b82f6' : '#93c5fd',
                    borderRadius: '4px 4px 0 0',
                    width: '100%',
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'center',
                    paddingTop: '8px'
                  }}
                >
                  <span style={{ 
                    fontSize: '0.75rem', 
                    color: '#ffffff', 
                    fontWeight: '500',
                    transform: 'rotate(-90deg)',
                    whiteSpace: 'nowrap'
                  }}>
                    {item.value}
                  </span>
                </div>
                <span style={{ 
                  fontSize: '0.75rem', 
                  color: '#6b7280', 
                  marginTop: '8px',
                  transform: 'rotate(-45deg)',
                  transformOrigin: 'center'
                }}>
                  {item.year}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #f0f9ff 0%, #ecfdf5 100%)', 
      padding: '16px' 
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ marginBottom: '32px' }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#1f2937', marginBottom: '8px' }}>
            🌡️ Climate Data Dashboard
          </h1>
          <p style={{ color: '#6b7280', fontSize: '1.125rem' }}>
            Real-time climate monitoring for Punjab and India
          </p>
        </div>

        {/* Region and Timeframe Selectors */}
        <div style={{ 
          display: 'flex', 
          gap: '16px', 
          marginBottom: '32px',
          flexWrap: 'wrap'
        }}>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              onClick={() => setSelectedRegion('punjab')}
              style={{
                padding: '8px 16px',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: selectedRegion === 'punjab' ? '#3b82f6' : '#f3f4f6',
                color: selectedRegion === 'punjab' ? '#ffffff' : '#374151',
                fontWeight: '500',
                cursor: 'pointer',
                transition: 'all 0.3s'
              }}
            >
              🏞️ Punjab
            </button>
            <button
              onClick={() => setSelectedRegion('india')}
              style={{
                padding: '8px 16px',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: selectedRegion === 'india' ? '#3b82f6' : '#f3f4f6',
                color: selectedRegion === 'india' ? '#ffffff' : '#374151',
                fontWeight: '500',
                cursor: 'pointer',
                transition: 'all 0.3s'
              }}
            >
              🇮🇳 India
            </button>
          </div>
          
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              onClick={() => setSelectedTimeframe('current')}
              style={{
                padding: '8px 16px',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: selectedTimeframe === 'current' ? '#10b981' : '#f3f4f6',
                color: selectedTimeframe === 'current' ? '#ffffff' : '#374151',
                fontWeight: '500',
                cursor: 'pointer',
                transition: 'all 0.3s'
              }}
            >
              📊 Current Data
            </button>
            <button
              onClick={() => setSelectedTimeframe('historical')}
              style={{
                padding: '8px 16px',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: selectedTimeframe === 'historical' ? '#10b981' : '#f3f4f6',
                color: selectedTimeframe === 'historical' ? '#ffffff' : '#374151',
                fontWeight: '500',
                cursor: 'pointer',
                transition: 'all 0.3s'
              }}
            >
              📈 Historical Trends
            </button>
          </div>
        </div>

        {/* Region Info Card */}
        <div style={{ 
          backgroundColor: '#ffffff', 
          borderRadius: '12px', 
          padding: '24px', 
          marginBottom: '32px',
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#1f2937' }}>
              {currentData.name}
            </h2>
            <span style={{ fontSize: '2rem' }}>
              {selectedRegion === 'punjab' ? '🌾' : '🏛️'}
            </span>
          </div>
          
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
            gap: '16px',
            fontSize: '0.875rem',
            color: '#6b7280'
          }}>
            <div><strong>Coordinates:</strong> {currentData.coordinates}</div>
            <div><strong>Area:</strong> {currentData.area}</div>
            <div><strong>Population:</strong> {currentData.population}</div>
            <div><strong>Last Updated:</strong> September 2024</div>
          </div>
        </div>

        {selectedTimeframe === 'current' ? (
          <>
            {/* Current Climate Metrics */}
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
              gap: '20px',
              marginBottom: '32px'
            }}>
              {renderMetricCard('Temperature', currentData.current.temperature, '🌡️')}
              {renderMetricCard('Rainfall', currentData.current.rainfall, '🌧️')}
              {renderMetricCard('Air Quality', currentData.current.airQuality, '💨')}
              {renderMetricCard('Humidity', currentData.current.humidity, '💧')}
            </div>

            {/* Climate Risks */}
            <div style={{ 
              backgroundColor: '#ffffff', 
              borderRadius: '12px', 
              padding: '24px', 
              boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
            }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: '600', color: '#1f2937', marginBottom: '20px' }}>
                ⚠️ Climate Risks & Challenges
              </h3>
              
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
                gap: '16px' 
              }}>
                {currentData.risks.map((risk, index) => (
                  <div 
                    key={index} 
                    style={{
                      padding: '16px',
                      border: '2px solid #f3f4f6',
                      borderRadius: '8px',
                      borderLeftColor: getSeverityColor(risk.severity),
                      borderLeftWidth: '4px'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                      <h4 style={{ fontWeight: '600', color: '#1f2937' }}>{risk.type}</h4>
                      <span style={{ 
                        fontSize: '0.75rem',
                        padding: '2px 8px',
                        borderRadius: '12px',
                        backgroundColor: getSeverityColor(risk.severity) + '20',
                        color: getSeverityColor(risk.severity),
                        fontWeight: '500'
                      }}>
                        {risk.severity}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '4px' }}>
                      <strong>Impact:</strong> {risk.impact}
                    </div>
                    <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                      <strong>Frequency:</strong> {risk.frequency}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : (
          /* Historical Trends */
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '32px' }}>
            {renderChart()}
            
            {/* Trend Analysis */}
            <div style={{ 
              backgroundColor: '#ffffff', 
              borderRadius: '12px', 
              padding: '24px', 
              boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
            }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>
                📊 Trend Analysis
              </h3>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
                <div style={{ padding: '16px', backgroundColor: '#fef2f2', borderRadius: '8px' }}>
                  <h4 style={{ fontWeight: '600', color: '#dc2626', marginBottom: '8px' }}>🌡️ Temperature Trends</h4>
                  <p style={{ fontSize: '0.875rem', color: '#374151', lineHeight: '1.5' }}>
                    {selectedRegion === 'punjab' 
                      ? "Punjab has experienced a steady temperature rise of 1.2°C since 1990, with more frequent heat waves affecting agriculture and public health."
                      : "India's average temperature has risen by 0.8°C since 1990, with significant regional variations and increasing extreme weather events."
                    }
                  </p>
                </div>
                
                <div style={{ padding: '16px', backgroundColor: '#eff6ff', borderRadius: '8px' }}>
                  <h4 style={{ fontWeight: '600', color: '#2563eb', marginBottom: '8px' }}>🌧️ Rainfall Patterns</h4>
                  <p style={{ fontSize: '0.875rem', color: '#374151', lineHeight: '1.5' }}>
                    {selectedRegion === 'punjab' 
                      ? "Rainfall has declined by 15% since 1990, contributing to water scarcity and affecting crop yields in the region."
                      : "India's monsoon patterns have become more variable, with some regions experiencing extreme rainfall while others face drought conditions."
                    }
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Action Items */}
        <div style={{ 
          backgroundColor: '#f0fdf4', 
          borderRadius: '12px', 
          padding: '24px', 
          marginTop: '32px',
          border: '1px solid #bbf7d0'
        }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: '600', color: '#166534', marginBottom: '16px' }}>
            💡 What You Can Do
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px' }}>
            <div>
              <h4 style={{ fontWeight: '600', color: '#059669', marginBottom: '4px' }}>🌱 Individual Actions</h4>
              <ul style={{ fontSize: '0.875rem', color: '#047857', paddingLeft: '20px' }}>
                <li>Reduce energy consumption</li>
                <li>Use public transportation</li>
                <li>Practice water conservation</li>
                <li>Support renewable energy</li>
              </ul>
            </div>
            <div>
              <h4 style={{ fontWeight: '600', color: '#059669', marginBottom: '4px' }}>🏘️ Community Actions</h4>
              <ul style={{ fontSize: '0.875rem', color: '#047857', paddingLeft: '20px' }}>
                <li>Plant trees and green spaces</li>
                <li>Organize awareness campaigns</li>
                <li>Support local climate initiatives</li>
                <li>Advocate for policy changes</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClimateData;