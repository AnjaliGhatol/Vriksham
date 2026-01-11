// InteractiveEcoStory.jsx
import React, { useState } from 'react';

const InteractiveEcoStory = () => {
  const [currentScene, setCurrentScene] = useState(0);
  const [completedActions, setCompletedActions] = useState([]);
  const [userChoices, setUserChoices] = useState({});

  const storyData = {
    title: "The Waste Crisis at Ludhiana Mandi",
    subtitle: "A True Environmental Emergency",
    location: "Ludhiana, Punjab",
    date: "August 23, 2023",
    
    scenes: [
      {
        id: 0,
        type: "introduction",
        title: "The Discovery",
        content: {
          narrative: "The morning sun cast long shadows across Ludhiana's bustling wholesale Sabzi Mandi. But beneath the vibrant displays of fresh vegetables, a hidden environmental disaster was unfolding. The Punjab Pollution Control Board (PPCB) had just discovered something shocking...",
          image: "🏪",
          stats: {
            "Legacy Waste": "15,000 metric tonnes",
            "Fresh Waste Daily": "4-5 tonnes",
            "Garbage Vehicles": "40-45 dumping illegally"
          }
        }
      },
      {
        id: 1,
        type: "problem",
        title: "The Shocking Reality",
        content: {
          narrative: "PPCB officials, accompanied by Deputy District Magistrate, uncovered a massive violation. Nearly 15,000 metric tonnes of legacy waste and fresh municipal solid waste were being dumped illegally, including hazardous domestic waste. The site had become a toxic nightmare.",
          image: "⚠️",
          details: [
            "Domestic hazardous waste including diapers and sanitary pads",
            "Vegetable waste and shopping bags scattered everywhere", 
            "40-45 garbage vehicles dumping waste daily",
            "Municipal corporation's illegal transportation of waste",
            "Violation of Solid Waste Management Rules 2016"
          ]
        }
      },
      {
        id: 2,
        type: "investigation",
        title: "The Investigation Unfolds",
        content: {
          narrative: "During the inspection, officials found that while some waste was being moved to other sites, no proper waste management or composting was taking place. The municipal corporation had installed compactors, but waste continued to accumulate, creating a health hazard for the community.",
          image: "🔍",
          findings: [
            "Waste outsourced to private firm since 2023-24",
            "Segregation and dumping into compactors ongoing",
            "1,700 tonnes of legacy waste cleared over 15 days",
            "Lifting process delayed due to continuous rains",
            "Residential garbage being dumped illegally"
          ]
        }
      },
      {
        id: 3,
        type: "consequence", 
        title: "Environmental Impact",
        content: {
          narrative: "The environmental consequences were severe. The contaminated soil, polluted groundwater, and toxic air emissions were affecting thousands of people in the area. The National Green Tribunal (NGT) was now involved, demanding immediate action.",
          image: "🌍",
          impacts: [
            "Soil contamination from hazardous waste",
            "Groundwater pollution affecting local wells",
            "Air quality deterioration from burning waste",
            "Health risks for market vendors and visitors",
            "Ecosystem damage to surrounding areas"
          ]
        }
      },
      {
        id: 4,
        type: "action",
        title: "Taking Action - What You Can Do",
        content: {
          narrative: "While authorities work on large-scale solutions, every individual can contribute to solving waste management issues in their community. Here are actionable steps you can take right now:",
          image: "💪",
          actions: [
            {
              id: "segregate",
              title: "Segregate Waste at Source",
              description: "Separate wet waste, dry waste, and hazardous waste at home",
              impact: "Reduces sorting burden and improves recycling efficiency",
              difficulty: "Easy"
            },
            {
              id: "compost",
              title: "Start Home Composting",
              description: "Convert kitchen waste into nutrient-rich compost for plants",
              impact: "Reduces 30-40% of household waste going to landfills",
              difficulty: "Medium"
            },
            {
              id: "reduce",
              title: "Reduce Single-Use Items",
              description: "Use reusable bags, bottles, and containers when shopping",
              impact: "Significantly reduces plastic waste generation",
              difficulty: "Easy"
            },
            {
              id: "report",
              title: "Report Illegal Dumping",
              description: "Document and report illegal waste dumping to local authorities",
              impact: "Helps prevent environmental violations like in Ludhiana",
              difficulty: "Easy"
            },
            {
              id: "educate",
              title: "Educate Your Community",
              description: "Share waste management knowledge with neighbors and friends",
              impact: "Creates multiplier effect for environmental awareness",
              difficulty: "Medium"
            },
            {
              id: "support",
              title: "Support Waste Management Initiatives",
              description: "Participate in local clean-up drives and recycling programs",
              impact: "Strengthens community-based environmental solutions",
              difficulty: "Medium"
            }
          ]
        }
      },
      {
        id: 5,
        type: "resolution",
        title: "The Path Forward",
        content: {
          narrative: "The Ludhiana case shows both the severity of India's waste crisis and the power of regulatory action. The PPCB's intervention led to immediate cleanup efforts, but lasting change requires community participation and individual responsibility.",
          image: "🌱",
          outcomes: [
            "NGT case filed for continuous monitoring",
            "Municipal corporation held accountable", 
            "Private waste management firm engaged",
            "Legacy waste removal initiated",
            "New waste management protocols implemented"
          ],
          message: "Your actions, no matter how small, contribute to a cleaner, healthier environment for all."
        }
      }
    ]
  };

  const handleActionComplete = (actionId) => {
    if (!completedActions.includes(actionId)) {
      setCompletedActions([...completedActions, actionId]);
    }
  };

  const handleChoice = (sceneId, choice) => {
    setUserChoices({
      ...userChoices,
      [sceneId]: choice
    });
  };

  const nextScene = () => {
    if (currentScene < storyData.scenes.length - 1) {
      setCurrentScene(currentScene + 1);
    }
  };

  const prevScene = () => {
    if (currentScene > 0) {
      setCurrentScene(currentScene - 1);
    }
  };

  const renderScene = () => {
    const scene = storyData.scenes[currentScene];

    switch (scene.type) {
      case "introduction":
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '4rem', marginBottom: '16px' }}>{scene.content.image}</div>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#1f2937', marginBottom: '16px' }}>{scene.title}</h2>
            </div>
            
            <p style={{ color: '#374151', lineHeight: '1.6', fontSize: '1.125rem' }}>
              {scene.content.narrative}
            </p>

            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
              gap: '16px', 
              backgroundColor: '#fef2f2', 
              padding: '24px', 
              borderRadius: '8px' 
            }}>
              <h3 style={{ gridColumn: '1 / -1', fontWeight: '600', color: '#991b1b', marginBottom: '8px' }}>Crisis Statistics:</h3>
              {Object.entries(scene.content.stats).map(([key, value]) => (
                <div key={key} style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#dc2626' }}>{value}</div>
                  <div style={{ fontSize: '0.875rem', color: '#b91c1c' }}>{key}</div>
                </div>
              ))}
            </div>
          </div>
        );

      case "problem":
      case "investigation":
      case "consequence":
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '4rem', marginBottom: '16px' }}>{scene.content.image}</div>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#1f2937', marginBottom: '16px' }}>{scene.title}</h2>
            </div>
            
            <p style={{ color: '#374151', lineHeight: '1.6', fontSize: '1.125rem' }}>
              {scene.content.narrative}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <h3 style={{ fontWeight: '600', color: '#1f2937' }}>Key Findings:</h3>
              {(scene.content.details || scene.content.findings || scene.content.impacts).map((item, index) => (
                <div key={index} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                  <span style={{ color: '#f97316', marginTop: '2px', flexShrink: 0 }}>⚠️</span>
                  <p style={{ color: '#374151' }}>{item}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case "action":
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '4rem', marginBottom: '16px' }}>{scene.content.image}</div>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#065f46', marginBottom: '16px' }}>{scene.title}</h2>
            </div>
            
            <p style={{ color: '#374151', lineHeight: '1.6', fontSize: '1.125rem', marginBottom: '32px' }}>
              {scene.content.narrative}
            </p>

            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
              gap: '24px' 
            }}>
              {scene.content.actions.map((action) => (
                <div 
                  key={action.id} 
                  style={{
                    padding: '24px',
                    borderRadius: '8px',
                    border: completedActions.includes(action.id) ? '2px solid #bbf7d0' : '2px solid #e5e7eb',
                    backgroundColor: completedActions.includes(action.id) ? '#f0fdf4' : '#ffffff',
                    transition: 'all 0.3s'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                    <h3 style={{ fontWeight: '600', color: '#1f2937' }}>{action.title}</h3>
                    <span style={{
                      padding: '4px 8px',
                      fontSize: '0.75rem',
                      borderRadius: '9999px',
                      backgroundColor: action.difficulty === 'Easy' ? '#dcfce7' : '#fef3c7',
                      color: action.difficulty === 'Easy' ? '#166534' : '#92400e'
                    }}>
                      {action.difficulty}
                    </span>
                  </div>
                  
                  <p style={{ color: '#6b7280', marginBottom: '12px' }}>{action.description}</p>
                  
                  <p style={{ fontSize: '0.875rem', color: '#2563eb', marginBottom: '16px' }}>
                    <strong>Impact:</strong> {action.impact}
                  </p>
                  
                  <button
                    onClick={() => handleActionComplete(action.id)}
                    style={{
                      width: '100%',
                      padding: '8px 16px',
                      borderRadius: '8px',
                      fontWeight: '500',
                      border: 'none',
                      cursor: completedActions.includes(action.id) ? 'default' : 'pointer',
                      backgroundColor: completedActions.includes(action.id) ? '#10b981' : '#f0fdf4',
                      color: completedActions.includes(action.id) ? '#ffffff' : '#166534',
                      transition: 'all 0.3s'
                    }}
                    disabled={completedActions.includes(action.id)}
                    onMouseOver={(e) => {
                      if (!completedActions.includes(action.id)) {
                        e.target.style.backgroundColor = '#dcfce7';
                      }
                    }}
                    onMouseOut={(e) => {
                      if (!completedActions.includes(action.id)) {
                        e.target.style.backgroundColor = '#f0fdf4';
                      }
                    }}
                  >
                    {completedActions.includes(action.id) ? (
                      <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <span style={{ marginRight: '8px' }}>✅</span>
                        Committed!
                      </span>
                    ) : (
                      'I will do this!'
                    )}
                  </button>
                </div>
              ))}
            </div>

            {completedActions.length > 0 && (
              <div style={{ 
                marginTop: '32px', 
                padding: '16px', 
                backgroundColor: '#f0fdf4', 
                borderRadius: '8px', 
                textAlign: 'center' 
              }}>
                <p style={{ color: '#166534', fontWeight: '500' }}>
                  🎉 You've committed to {completedActions.length} action{completedActions.length > 1 ? 's' : ''}! 
                  Every small step makes a difference.
                </p>
              </div>
            )}
          </div>
        );

      case "resolution":
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '4rem', marginBottom: '16px' }}>{scene.content.image}</div>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#065f46', marginBottom: '16px' }}>{scene.title}</h2>
            </div>
            
            <p style={{ color: '#374151', lineHeight: '1.6', fontSize: '1.125rem' }}>
              {scene.content.narrative}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <h3 style={{ fontWeight: '600', color: '#1f2937' }}>Positive Outcomes:</h3>
              {scene.content.outcomes.map((outcome, index) => (
                <div key={index} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                  <span style={{ color: '#10b981', marginTop: '2px', flexShrink: 0 }}>✅</span>
                  <p style={{ color: '#374151' }}>{outcome}</p>
                </div>
              ))}
            </div>

            <div style={{ 
              backgroundColor: '#f0fdf4', 
              padding: '24px', 
              borderRadius: '8px', 
              textAlign: 'center' 
            }}>
              <p style={{ color: '#166534', fontWeight: '500', fontSize: '1.125rem' }}>
                {scene.content.message}
              </p>
              {completedActions.length > 0 && (
                <p style={{ color: '#16a34a', marginTop: '8px' }}>
                  You're already on the path to making a positive impact with {completedActions.length} commitment{completedActions.length > 1 ? 's' : ''}!
                </p>
              )}
            </div>
          </div>
        );

      default:
        return <div>Unknown scene type</div>;
    }
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #eff6ff 0%, #f0fdf4 100%)', 
      padding: '16px' 
    }}>
      <div style={{ maxWidth: '1024px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ 
          backgroundColor: '#ffffff', 
          borderRadius: '12px 12px 0 0', 
          padding: '24px', 
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)' 
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ color: '#2563eb' }}>📍</span>
              <span style={{ fontSize: '0.875rem', color: '#6b7280' }}>{storyData.location} • {storyData.date}</span>
            </div>
            <div style={{ fontSize: '0.875rem', color: '#9ca3af' }}>
              {currentScene + 1} / {storyData.scenes.length}
            </div>
          </div>
          
          <h1 style={{ fontSize: '1.875rem', fontWeight: 'bold', color: '#1f2937', marginBottom: '8px' }}>{storyData.title}</h1>
          <p style={{ color: '#6b7280' }}>{storyData.subtitle}</p>
          
          {/* Progress Bar */}
          <div style={{ marginTop: '16px', width: '100%', backgroundColor: '#e5e7eb', borderRadius: '9999px', height: '8px' }}>
            <div 
              style={{ 
                backgroundColor: '#3b82f6', 
                height: '8px', 
                borderRadius: '9999px', 
                transition: 'all 0.3s',
                width: `${((currentScene + 1) / storyData.scenes.length) * 100}%`
              }}
            ></div>
          </div>
        </div>

        {/* Main Content */}
        <div style={{ backgroundColor: '#ffffff', padding: '32px', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)' }}>
          {renderScene()}
        </div>

        {/* Navigation */}
        <div style={{ 
          backgroundColor: '#ffffff', 
          borderRadius: '0 0 12px 12px', 
          padding: '24px', 
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)' 
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <button
              onClick={prevScene}
              disabled={currentScene === 0}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 16px',
                color: currentScene === 0 ? '#9ca3af' : '#6b7280',
                backgroundColor: 'transparent',
                border: 'none',
                cursor: currentScene === 0 ? 'not-allowed' : 'pointer',
                transition: 'color 0.3s'
              }}
              onMouseOver={(e) => {
                if (currentScene !== 0) {
                  e.target.style.color = '#1f2937';
                }
              }}
              onMouseOut={(e) => {
                if (currentScene !== 0) {
                  e.target.style.color = '#6b7280';
                }
              }}
            >
              <span>◀</span>
              <span>Previous</span>
            </button>

            <div style={{ display: 'flex', gap: '8px' }}>
              {storyData.scenes.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentScene(index)}
                  style={{
                    width: '12px',
                    height: '12px',
                    borderRadius: '50%',
                    border: 'none',
                    cursor: 'pointer',
                    backgroundColor: index === currentScene ? '#3b82f6' : index < currentScene ? '#10b981' : '#d1d5db',
                    transition: 'all 0.3s'
                  }}
                />
              ))}
            </div>

            <button
              onClick={nextScene}
              disabled={currentScene === storyData.scenes.length - 1}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 16px',
                color: currentScene === storyData.scenes.length - 1 ? '#9ca3af' : '#2563eb',
                backgroundColor: 'transparent',
                border: 'none',
                cursor: currentScene === storyData.scenes.length - 1 ? 'not-allowed' : 'pointer',
                transition: 'color 0.3s'
              }}
              onMouseOver={(e) => {
                if (currentScene !== storyData.scenes.length - 1) {
                  e.target.style.color = '#1d4ed8';
                }
              }}
              onMouseOut={(e) => {
                if (currentScene !== storyData.scenes.length - 1) {
                  e.target.style.color = '#2563eb';
                }
              }}
            >
              <span>{currentScene === storyData.scenes.length - 1 ? 'Complete' : 'Next'}</span>
              <span>▶</span>
            </button>
          </div>
        </div>

        {/* Summary Stats */}
        {completedActions.length > 0 && (
          <div style={{ 
            marginTop: '24px', 
            backgroundColor: '#ffffff', 
            borderRadius: '12px', 
            padding: '24px', 
            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)' 
          }}>
            <h3 style={{ 
              fontSize: '1.125rem', 
              fontWeight: '600', 
              color: '#1f2937', 
              marginBottom: '16px', 
              display: 'flex', 
              alignItems: 'center' 
            }}>
              <span style={{ marginRight: '8px', color: '#10b981' }}>👥</span>
              Your Environmental Impact Commitments
            </h3>
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
              gap: '16px' 
            }}>
              <div style={{ textAlign: 'center', padding: '16px', backgroundColor: '#f0fdf4', borderRadius: '8px' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#10b981' }}>{completedActions.length}</div>
                <div style={{ fontSize: '0.875rem', color: '#166534' }}>Actions Committed</div>
              </div>
              <div style={{ textAlign: 'center', padding: '16px', backgroundColor: '#eff6ff', borderRadius: '8px' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#2563eb' }}>
                  {Math.round((completedActions.length / 6) * 100)}%
                </div>
                <div style={{ fontSize: '0.875rem', color: '#1d4ed8' }}>Engagement Level</div>
              </div>
              <div style={{ textAlign: 'center', padding: '16px', backgroundColor: '#faf5ff', borderRadius: '8px' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#7c3aed' }}>High</div>
                <div style={{ fontSize: '0.875rem', color: '#5b21b6' }}>Impact Potential</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default InteractiveEcoStory;