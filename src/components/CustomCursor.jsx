import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

// Helper class for high-performance canvas particle trail and bursts
class Particle {
  constructor(x, y, colorStart, colorEnd, isBurst = false) {
    this.x = x;
    this.y = y;
    // Burst particles are slightly larger and faster, trail particles are smaller
    this.size = isBurst ? Math.random() * 5 + 3 : Math.random() * 3 + 1.5;
    
    // Random direction
    const angle = Math.random() * Math.PI * 2;
    const force = isBurst ? Math.random() * 5 + 2 : Math.random() * 0.8 + 0.2;
    
    this.vx = Math.cos(angle) * force;
    this.vy = Math.sin(angle) * force;
    
    // Trail particles float slightly upwards, burst particles have a tiny gravity pull
    this.gravity = isBurst ? 0.08 : -0.01;
    this.friction = 0.98;
    
    this.alpha = 1;
    this.decay = isBurst ? Math.random() * 0.02 + 0.015 : Math.random() * 0.025 + 0.015;
    
    this.colorStart = colorStart;
    this.colorEnd = colorEnd;
    this.isStartColor = Math.random() > 0.4;
  }

  update() {
    this.vx *= this.friction;
    this.vy *= this.friction;
    this.vy += this.gravity;
    this.x += this.vx;
    this.y += this.vy;
    this.alpha -= this.decay;
  }

  draw(ctx) {
    ctx.save();
    ctx.globalAlpha = this.alpha;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    
    // Choose color
    const color = this.isStartColor ? this.colorStart : this.colorEnd;
    ctx.fillStyle = color;
    
    // Dynamic glow effect for particles
    ctx.shadowBlur = this.size * 1.5;
    ctx.shadowColor = color;
    
    ctx.fill();
    ctx.restore();
  }
}

export default function CustomCursor({ cursorStyle = 'both' }) {
  // Hide custom cursor on mobile or touch devices
  const [isMobile, setIsMobile] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const mouseRef = useRef({ x: 0, y: 0, lastX: 0, lastY: 0 });

  // Spring animations for the smooth cursor ring
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  const springConfig = { damping: 40, stiffness: 400, mass: 0.4 };
  const cursorRingX = useSpring(cursorX, springConfig);
  const cursorRingY = useSpring(cursorY, springConfig);

  // Check device type
  useEffect(() => {
    const checkDevice = () => {
      const mobileWidth = window.innerWidth < 768;
      const touchCapable = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
      setIsMobile(mobileWidth || touchCapable);
    };

    checkDevice();
    window.addEventListener('resize', checkDevice);
    return () => window.removeEventListener('resize', checkDevice);
  }, []);

  // Set up mouse listeners and mouse move animations
  useEffect(() => {
    if (isMobile || cursorStyle === 'none') return;

    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      
      // Update motion values for spring-based follow ring
      cursorX.set(clientX);
      cursorY.set(clientY);
      
      mouseRef.current.x = clientX;
      mouseRef.current.y = clientY;

      // Add particles if trail or both options are active
      if (cursorStyle === 'trail' || cursorStyle === 'both') {
        const dist = Math.hypot(
          clientX - mouseRef.current.lastX,
          clientY - mouseRef.current.lastY
        );

        // Only emit if mouse moved enough to avoid clumped particles
        if (dist > 8) {
          const rootStyle = window.getComputedStyle(document.documentElement);
          const colorStart = rootStyle.getPropertyValue('--accent-start').trim() || '#6366f1';
          const colorEnd = rootStyle.getPropertyValue('--accent-end').trim() || '#8b5cf6';
          
          // Emit a few particles along the path
          const numParticles = Math.min(Math.floor(dist / 12) + 1, 3);
          for (let i = 0; i < numParticles; i++) {
            const ratio = i / numParticles;
            const px = mouseRef.current.lastX + (clientX - mouseRef.current.lastX) * ratio;
            const py = mouseRef.current.lastY + (clientY - mouseRef.current.lastY) * ratio;
            particlesRef.current.push(new Particle(px, py, colorStart, colorEnd, false));
          }
          
          mouseRef.current.lastX = clientX;
          mouseRef.current.lastY = clientY;
        }
      }
    };

    // Track click burst
    const handleMouseDown = () => {
      setIsClicked(true);
      
      // Spawn burst particles on click if trail/both is enabled
      if (cursorStyle === 'trail' || cursorStyle === 'both') {
        const rootStyle = window.getComputedStyle(document.documentElement);
        const colorStart = rootStyle.getPropertyValue('--accent-start').trim() || '#6366f1';
        const colorEnd = rootStyle.getPropertyValue('--accent-end').trim() || '#8b5cf6';
        
        for (let i = 0; i < 20; i++) {
          particlesRef.current.push(
            new Particle(mouseRef.current.x, mouseRef.current.y, colorStart, colorEnd, true)
          );
        }
      }
    };

    const handleMouseUp = () => {
      setIsClicked(false);
    };

    // Hover states for interactive items
    const handleMouseOver = (e) => {
      const target = e.target;
      if (!target) return;
      const isInteractive = target.closest('a, button, input, select, textarea, [role="button"], .interactive-hover');
      if (isInteractive) {
        setIsHovered(true);
      }
    };

    const handleMouseOut = (e) => {
      const target = e.target;
      if (!target) return;
      const isInteractive = target.closest('a, button, input, select, textarea, [role="button"], .interactive-hover');
      if (isInteractive) {
        setIsHovered(false);
      }
    };

    window.addEventListener('pointermove', handleMouseMove, { passive: true });
    window.addEventListener('pointerdown', handleMouseDown, { passive: true });
    window.addEventListener('pointerup', handleMouseUp, { passive: true });
    window.addEventListener('mouseover', handleMouseOver, { passive: true });
    window.addEventListener('mouseout', handleMouseOut, { passive: true });

    // Hide the native cursor if custom cursor is active
    if (cursorStyle === 'ring' || cursorStyle === 'both') {
      document.body.classList.add('custom-cursor-active');
    }

    return () => {
      window.removeEventListener('pointermove', handleMouseMove);
      window.removeEventListener('pointerdown', handleMouseDown);
      window.removeEventListener('pointerup', handleMouseUp);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mouseout', handleMouseOut);
      document.body.classList.remove('custom-cursor-active');
    };
  }, [isMobile, cursorStyle, cursorX, cursorY]);

  // Particle Canvas loop
  useEffect(() => {
    if (isMobile || cursorStyle === 'none' || cursorStyle === 'ring') return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationId;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const updateParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const particles = particlesRef.current;
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.update();
        if (p.alpha <= 0) {
          particles.splice(i, 1);
        } else {
          p.draw(ctx);
        }
      }

      animationId = requestAnimationFrame(updateParticles);
    };

    animationId = requestAnimationFrame(updateParticles);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [isMobile, cursorStyle]);

  // Don't render anything if mobile or cursor style is 'none'
  if (isMobile || cursorStyle === 'none') {
    return null;
  }

  const showRing = cursorStyle === 'ring' || cursorStyle === 'both';
  const showTrail = cursorStyle === 'trail' || cursorStyle === 'both';

  return (
    <>
      {/* Canvas for Particle Trails */}
      {showTrail && (
        <canvas
          ref={canvasRef}
          className="fixed inset-0 pointer-events-none z-[9999]"
        />
      )}

      {/* Custom Spring Ring & Center Dot */}
      {showRing && (
        <>
          {/* Spring-following Outer Ring */}
          <motion.div
            className="fixed top-0 left-0 w-8 h-8 rounded-full border-2 border-accent-start pointer-events-none z-[9999] select-none -translate-x-1/2 -translate-y-1/2"
            style={{
              x: cursorRingX,
              y: cursorRingY,
              borderColor: 'var(--accent-start)',
              boxShadow: isHovered 
                ? '0 0 16px var(--accent-start)' 
                : '0 0 4px var(--accent-muted)',
            }}
            animate={{
              scale: isHovered ? 1.8 : isClicked ? 0.85 : 1,
              backgroundColor: isHovered ? 'var(--accent-muted)' : 'rgba(0, 0, 0, 0)',
            }}
            transition={{
              type: 'spring',
              stiffness: 450,
              damping: 25,
              mass: 0.2
            }}
          />

          {/* Instant-follow Center Dot */}
          <motion.div
            className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-accent-end pointer-events-none z-[9999] select-none -translate-x-1/2 -translate-y-1/2"
            style={{
              x: cursorX,
              y: cursorY,
              backgroundColor: 'var(--accent-end)',
            }}
            animate={{
              scale: isHovered ? 0 : isClicked ? 1.4 : 1,
            }}
            transition={{
              duration: 0.15
            }}
          />
        </>
      )}
    </>
  );
}
