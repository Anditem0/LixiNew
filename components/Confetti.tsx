import React, { useEffect, useRef } from 'react';

const Confetti: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const colors = ['#FFD700', '#FF0000', '#FFFFFF', '#00FF00', '#FFA500', '#00FFFF', '#FF00FF'];
    const particles: any[] = [];

    // Create a burst of particles initially
    for (let i = 0; i < 200; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height * -1, // Start above screen
        w: Math.random() * 8 + 4,
        h: Math.random() * 4 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        vy: Math.random() * 3 + 2,
        vx: Math.random() * 2 - 1,
        angle: Math.random() * 360,
        va: Math.random() * 5 - 2.5,
        type: Math.random() > 0.5 ? 'rect' : 'circle' 
      });
    }

    let animationId: number;
    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      
      particles.forEach((p) => {
        p.y += p.vy;
        p.x += p.vx + Math.sin(p.y * 0.01); // Add sine wave sway
        p.angle += p.va;

        // Reset if goes below screen
        if (p.y > height) {
           p.y = -20;
           p.x = Math.random() * width;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.angle * Math.PI) / 180);
        ctx.fillStyle = p.color;
        
        if (p.type === 'rect') {
            ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        } else {
            ctx.beginPath();
            ctx.arc(0, 0, p.w/2, 0, Math.PI*2);
            ctx.fill();
        }
        
        ctx.restore();
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;
    };
    window.addEventListener('resize', handleResize);
    return () => {
        cancelAnimationFrame(animationId);
        window.removeEventListener('resize', handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 z-20 pointer-events-none" />;
};

export default Confetti;