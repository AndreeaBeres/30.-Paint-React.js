import React, { useState, useRef, useEffect } from 'react';
import { Palette, RefreshCw, Download, Lightbulb, Heart, Brain, Clock } from 'lucide-react';
import './DrawingApp.css';

interface Reason {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const DrawingApp: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState<boolean>(false);
  const [currentColor, setCurrentColor] = useState<string>('#2563eb');
  const [brushSize, setBrushSize] = useState<number>(3);
  const [showMotivation, setShowMotivation] = useState<boolean>(true);
  const [currentReason, setCurrentReason] = useState<number>(0);

  const reasons: Reason[] = [
    {
      icon: <Brain size={24} />,
      title: "Boost Creativity",
      description: "Drawing stimulates both sides of your brain, enhancing creative thinking and problem-solving abilities."
    },
    {
      icon: <Heart size={24} />,
      title: "Reduce Stress",
      description: "The meditative nature of drawing helps lower cortisol levels and provides a mental escape from daily pressures."
    },
    {
      icon: <Lightbulb size={24} />,
      title: "Improve Focus",
      description: "Drawing requires concentration and mindfulness, training your ability to focus on the present moment."
    },
    {
      icon: <Clock size={24} />,
      title: "Express Yourself",
      description: "Visual art provides a unique outlet for emotions and thoughts that words sometimes can't capture."
    }
  ];

  const colors: string[] = ['#2563eb', '#dc2626', '#059669', '#d97706', '#7c3aed', '#be123c', '#0891b2', '#4338ca'];

  useEffect(() => {
    if (!showMotivation) {
      const timer = setTimeout(() => {
        const canvas = canvasRef.current;
        if (canvas) {
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
          }
        }
      }, 100);
      
      return () => clearTimeout(timer);
    }
  }, [showMotivation]);

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const rect = canvas.getBoundingClientRect();
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    setIsDrawing(true);
    ctx.beginPath();
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const rect = canvas.getBoundingClientRect();
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    ctx.strokeStyle = currentColor;
    ctx.lineWidth = brushSize;
    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  const downloadDrawing = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const link = document.createElement('a');
    link.download = 'my-drawing.png';
    link.href = canvas.toDataURL();
    link.click();
  };

  const nextReason = () => {
    setCurrentReason((prev) => (prev + 1) % reasons.length);
  };

  if (showMotivation) {
    return (
      <div className="motivation-screen">
        <div className="motivation-container">
          <div className="motivation-header">
            <h1 className="main-title">Should You Draw?</h1>
            <p className="subtitle">Absolutely! Here's why...</p>
          </div>

          <div className="reason-card">
            <div className="reason-icon">
              {reasons[currentReason].icon}
            </div>
            <h3 className="reason-title">
              {reasons[currentReason].title}
            </h3>
            <p className="reason-description">
              {reasons[currentReason].description}
            </p>
          </div>

          <div className="button-group">
            <button onClick={nextReason} className="secondary-button">
              <RefreshCw size={20} />
              More Reasons
            </button>
            <button onClick={() => setShowMotivation(false)} className="primary-button">
              <Palette size={20} />
              Start Drawing!
            </button>
          </div>

          <div className="dots-indicator">
            {reasons.map((_, index) => (
              <div
                key={index}
                className={`dot ${index === currentReason ? 'active' : ''}`}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="drawing-screen">
      <div className="drawing-container">
        <div className="drawing-card">
          <div className="header">
            <h2 className="canvas-title">Your Canvas Awaits</h2>
            <button onClick={() => setShowMotivation(true)} className="why-draw-button">
              Why draw? →
            </button>
          </div>

          <div className="tools-panel">
            <div className="tools-content">
              <div className="color-section">
                <span className="tool-label">Colors:</span>
                <div className="color-palette">
                  {colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setCurrentColor(color)}
                      className={`color-button ${currentColor === color ? 'active' : ''}`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>
              
              <div className="size-section">
                <span className="tool-label">Size:</span>
                <input
                  type="range"
                  min="1"
                  max="20"
                  value={brushSize}
                  onChange={(e) => setBrushSize(Number(e.target.value))}
                  className="size-slider"
                />
                <span className="size-value">{brushSize}</span>
              </div>

              <div className="action-buttons">
                <button onClick={clearCanvas} className="clear-button">
                  Clear
                </button>
                <button onClick={downloadDrawing} className="save-button">
                  <Download size={16} />
                  Save
                </button>
              </div>
            </div>
          </div>

          <div className="canvas-wrapper">
            {!showMotivation && (
              <canvas
                ref={canvasRef}
                width={800}
                height={600}
                className="drawing-canvas"
                onMouseDown={startDrawing}
                onMouseMove={draw}
                onMouseUp={stopDrawing}
                onMouseLeave={stopDrawing}
              />
            )}
          </div>

          <p className="canvas-instructions">
            Click and drag to draw • Express yourself freely • There are no mistakes, only discoveries
          </p>
        </div>
      </div>
    </div>
  );
};

export default DrawingApp;