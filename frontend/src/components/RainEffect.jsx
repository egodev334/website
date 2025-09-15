import React, { useEffect, useRef } from 'react';

const RainEffect = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const raindrops = [];
    const maxRaindrops = 150;

    // Create raindrop class
    class Raindrop {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.speed = Math.random() * 8 + 4;
        this.size = Math.random() * 3 + 2;
        this.opacity = Math.random() * 0.8 + 0.6;
        this.length = Math.random() * 15 + 10;
      }

      update() {
        this.y += this.speed;
        if (this.y > canvas.height + 20) {
          this.y = -this.length;
          this.x = Math.random() * canvas.width;
        }
      }

      draw() {
        ctx.save();
        ctx.globalAlpha = this.opacity;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.lineWidth = this.size;
        ctx.lineCap = 'round';
        
        // Draw realistic raindrop as a line
        ctx.beginPath();
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(this.x, this.y + this.length);
        ctx.stroke();
        
        // Add a small droplet effect at the bottom
        ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
        ctx.beginPath();
        ctx.arc(this.x, this.y + this.length, this.size * 0.8, 0, 2 * Math.PI);
        ctx.fill();
        
        ctx.restore();
      }
    }

    // Initialize raindrops
    for (let i = 0; i < maxRaindrops; i++) {
      raindrops.push(new Raindrop());
    }

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      raindrops.forEach(raindrop => {
        raindrop.update();
        raindrop.draw();
      });
      
      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-0"
      style={{ background: 'transparent' }}
    />
  );
};

export default RainEffect;