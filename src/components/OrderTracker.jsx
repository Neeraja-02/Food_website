import React, { useState, useEffect, useMemo } from 'react';
import { CheckCircle, Clock, MapPin, Phone, MessageSquare, ArrowLeft, Home } from 'lucide-react';

const TRACKING_STAGES = [
  { id: 0, title: "Order Confirmed", desc: "Your order is accepted by the restaurant.", duration: 3000 },
  { id: 1, title: "Preparing Meal", desc: "Chef is preparing your fresh dish.", duration: 6000 },
  { id: 2, title: "Picked Up", desc: "Ramesh Kumar has picked up your order.", duration: 4000 },
  { id: 3, title: "Out for Delivery", desc: "Rider is heading towards your location.", duration: 8000 },
  { id: 4, title: "Arrived", desc: "Enjoy your hot, fresh meal!", duration: 0 }
];

export default function OrderTracker({ orderDetails, restaurant, onBackToHome }) {
  const [currentStage, setCurrentStage] = useState(0);
  const [eta, setEta] = useState(restaurant?.deliveryTime || 30);

  // Simulated progress timelines
  useEffect(() => {
    if (currentStage >= TRACKING_STAGES.length - 1) return;

    const currentStageInfo = TRACKING_STAGES[currentStage];
    const timer = setTimeout(() => {
      setCurrentStage(prev => prev + 1);
      setEta(prev => Math.max(0, prev - Math.round(Math.random() * 5 + 2)));
    }, currentStageInfo.duration);

    return () => clearTimeout(timer);
  }, [currentStage]);

  // Interpolate rider coordinates on map based on current progress
  const riderPosition = useMemo(() => {
    // Restaurant position: (60, 200)
    // Waypoint 1: (150, 100)
    // Waypoint 2: (220, 220)
    // Waypoint 3: (300, 120)
    // User House position: (380, 160)
    
    switch(currentStage) {
      case 0:
      case 1:
        // Rider is at the Restaurant
        return { x: 60, y: 200 };
      case 2:
        // Picked up (moving to Waypoint 1)
        return { x: 150, y: 100 };
      case 3:
        // Out for delivery (moving towards User House)
        return { x: 260, y: 170 };
      case 4:
        // Delivered at User House
        return { x: 380, y: 160 };
      default:
        return { x: 60, y: 200 };
    }
  }, [currentStage]);

  const handleCall = () => {
    alert("Simulating call to driver Ramesh Kumar (+91 98765-43210)...");
  };

  const handleChat = () => {
    alert("Rider: 'Sir, I have picked up the food and will reach in 10 minutes.'");
  };

  return (
    <div className="tracker-container">
      {/* Header */}
      <div className="tracker-header">
        <div className="tracker-title-group">
          <h2>Track Your Order</h2>
          <p>Order ID: #BITE-{Math.floor(100000 + Math.random() * 900000)}</p>
        </div>
        <div className="eta-badge">
          <div className="eta-label">Estimated Arrival</div>
          <div className="eta-time">
            {currentStage === 4 ? "Delivered" : `${eta} mins`}
          </div>
        </div>
      </div>

      {/* Main Grid: Timeline + Map */}
      <div className="tracker-content">
        
        {/* Timeline Tracking */}
        <div>
          <div className="timeline">
            {TRACKING_STAGES.map((stage) => {
              const isCompleted = stage.id < currentStage;
              const isActive = stage.id === currentStage;
              
              let stepClass = "";
              if (isCompleted) stepClass = "completed";
              else if (isActive) stepClass = "active";

              return (
                <div key={stage.id} className={`timeline-step ${stepClass}`}>
                  <div className="timeline-dot" />
                  <div className="timeline-step-info">
                    <h3 className="timeline-step-title">{stage.title}</h3>
                    <p className="timeline-step-desc">{stage.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Delivery Driver Info Card */}
          <div className="rider-driver-card">
            <img 
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80" 
              alt="Rider"
              className="driver-avatar"
            />
            <div className="driver-info">
              <span className="driver-name">Ramesh Kumar</span>
              <div className="driver-rating">
                ★ 4.8 <span>(Delivery Partner)</span>
              </div>
            </div>
            <div className="driver-actions">
              <button className="driver-btn" onClick={handleCall} title="Call Driver">
                <Phone size={16} />
              </button>
              <button className="driver-btn" onClick={handleChat} title="Chat with Driver">
                <MessageSquare size={16} />
              </button>
            </div>
          </div>

          {/* Back to Home if delivered */}
          {currentStage === 4 && (
            <button 
              className="checkout-btn" 
              style={{ marginTop: '24px', backgroundColor: 'var(--green)', backgroundImage: 'none' }}
              onClick={onBackToHome}
            >
              <Home size={18} />
              Order Completed - Order Again
            </button>
          )}
        </div>

        {/* Animated Map */}
        <div>
          <h3 style={{ fontSize: '15px', fontWeight: 600, marginBottom: '12px' }}>Live Location Map</h3>
          
          <div className="simulated-map-container">
            <svg viewBox="0 0 450 300" className="simulated-map-svg">
              {/* Map background grids/roads */}
              <rect width="450" height="300" fill="var(--bg-input)" rx="16" />
              
              {/* Grid Roads */}
              <path d="M0,50 L450,50" stroke="var(--border-color)" strokeWidth="6" fill="none" />
              <path d="M0,150 L450,150" stroke="var(--border-color)" strokeWidth="6" fill="none" />
              <path d="M0,250 L450,250" stroke="var(--border-color)" strokeWidth="6" fill="none" />
              <path d="M100,0 L100,300" stroke="var(--border-color)" strokeWidth="6" fill="none" />
              <path d="M220,0 L220,300" stroke="var(--border-color)" strokeWidth="6" fill="none" />
              <path d="M340,0 L340,300" stroke="var(--border-color)" strokeWidth="6" fill="none" />

              {/* Delivery Path Road */}
              <path 
                id="delivery-path"
                d="M 60 200 L 150 100 L 220 220 L 300 120 L 380 160" 
                stroke="rgba(252, 128, 25, 0.4)" 
                strokeWidth="6" 
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none" 
              />
              
              {/* Animated delivery line */}
              <path 
                d="M 60 200 L 150 100 L 220 220 L 300 120 L 380 160" 
                stroke="var(--orange)" 
                strokeWidth="3" 
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
                className="map-road"
              />

              {/* Restaurant Pin */}
              <circle cx="60" cy="200" r="16" fill="var(--bg-card)" stroke="var(--primary)" strokeWidth="3" />
              <text x="60" y="204" fontSize="10" textAnchor="middle">🍳</text>
              <text x="60" y="228" fontSize="11" fontWeight="700" textAnchor="middle" fill="var(--text-main)">
                {restaurant?.name.split(' ')[0]}
              </text>

              {/* User House Pin */}
              <circle cx="380" cy="160" r="16" fill="var(--bg-card)" stroke="var(--green)" strokeWidth="3" />
              <text x="380" y="164" fontSize="10" textAnchor="middle">🏠</text>
              <text x="380" y="188" fontSize="11" fontWeight="700" textAnchor="middle" fill="var(--text-main)">
                Home
              </text>

              {/* Moving Rider Marker */}
              <g 
                className="animated-driver" 
                style={{ transform: `translate(${riderPosition.x}px, ${riderPosition.y}px)` }}
              >
                <circle cx="0" cy="0" r="14" fill="var(--orange)" className="pulsing-dot" />
                <circle cx="0" cy="0" r="12" fill="var(--orange)" style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))' }} />
                <text x="0" y="4" fontSize="10" textAnchor="middle">🏍️</text>
              </g>
            </svg>
          </div>
        </div>

      </div>
    </div>
  );
}
