import React, { useEffect, useState } from 'react';

interface Blossom {
  id: number;
  left: number;
  animationDuration: number;
  animationDelay: number;
  size: number;
  swayDuration: number;
  opacity: number;
  initialRotation: number;
  type: 'apricot' | 'peach'; // Mai hoặc Đào
}

const FallingBlossoms: React.FC = () => {
  const [blossoms, setBlossoms] = useState<Blossom[]>([]);

  useEffect(() => {
    // Tăng số lượng hoa lên gấp đôi để tạo hiệu ứng "mưa hoa"
    const count = 60; 
    const newBlossoms: Blossom[] = [];

    for (let i = 0; i < count; i++) {
      const depth = Math.random(); 

      newBlossoms.push({
        id: i,
        left: Math.random() * 100,
        // Tốc độ rơi đa dạng hơn
        animationDuration: 10 + Math.random() * 15 + (1 - depth) * 5,
        animationDelay: Math.random() * -40, 
        // Kích thước to nhỏ khác nhau rõ rệt
        size: 10 + depth * 25, 
        swayDuration: 3 + Math.random() * 7,
        opacity: 0.4 + depth * 0.6,
        initialRotation: Math.random() * 360,
        type: Math.random() > 0.85 ? 'peach' : 'apricot', // 15% hoa đào hồng, 85% hoa mai vàng
      });
    }

    setBlossoms(newBlossoms);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {blossoms.map((b) => (
        <div
          key={b.id}
          className={`blossom ${b.type === 'peach' ? 'text-pink-400' : 'text-gold'}`}
          style={{
            left: `${b.left}%`,
            width: `${b.size}px`,
            height: `${b.size}px`,
            opacity: b.opacity,
            animationDuration: `${b.animationDuration}s, ${b.swayDuration}s`,
            animationDelay: `${b.animationDelay}s, ${b.animationDelay - Math.random() * 5}s`,
            zIndex: b.size > 20 ? 10 : 0, // Hoa to bay lên trên
            filter: b.size < 15 ? 'blur(1px)' : 'none' // Hoa nhỏ ở xa hơi mờ
          }}
        >
          <div style={{ transform: `rotate(${b.initialRotation}deg)`, width: '100%', height: '100%' }}>
            <svg viewBox="0 0 100 100" fill="currentColor" className="w-full h-full drop-shadow-sm">
              <path d="M50 50 C50 20, 30 0, 50 0 C70 0, 50 20, 50 50 C80 50, 100 30, 100 50 C100 70, 80 50, 50 50 C50 80, 70 100, 50 100 C30 100, 50 80, 50 50 C20 50, 0 70, 0 50 C0 30, 20 50, 50 50 Z" />
              <circle cx="50" cy="50" r="12" className={b.type === 'peach' ? 'text-yellow-200' : 'text-orange-400/80'} fill="currentColor" />
            </svg>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FallingBlossoms;