import React, { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere } from '@react-three/drei';

const BubbleEffect = ({ fishPosition, fishSwimming }) => {
  const bubblesRef = useRef([]);
  const bubbleCount = 8;

  useEffect(() => {
    // Initialize bubbles
    bubblesRef.current = Array.from({ length: bubbleCount }, () => ({
      position: [0, 0, 0],
      velocity: [0, 0, 0],
      size: Math.random() * 0.1 + 0.05,
      opacity: Math.random() * 0.5 + 0.3,
      life: 0,
      maxLife: Math.random() * 100 + 50
    }));
  }, []);

  useFrame((state) => {
    if (!fishSwimming) return;

    bubblesRef.current.forEach((bubble, index) => {
      // Update bubble life
      bubble.life += 1;
      
      // Reset bubble when it reaches max life
      if (bubble.life > bubble.maxLife) {
        bubble.life = 0;
        bubble.position = [
          fishPosition[0] + (Math.random() - 0.5) * 0.5,
          fishPosition[1] + (Math.random() - 0.5) * 0.5,
          fishPosition[2] + (Math.random() - 0.5) * 0.5
        ];
        bubble.velocity = [
          (Math.random() - 0.5) * 0.02,
          Math.random() * 0.03 + 0.01,
          (Math.random() - 0.5) * 0.02
        ];
        bubble.size = Math.random() * 0.1 + 0.05;
        bubble.opacity = Math.random() * 0.5 + 0.3;
        bubble.maxLife = Math.random() * 100 + 50;
      }

      // Update bubble position
      bubble.position[0] += bubble.velocity[0];
      bubble.position[1] += bubble.velocity[1];
      bubble.position[2] += bubble.velocity[2];

      // Add some wobble
      bubble.position[0] += Math.sin(state.clock.elapsedTime * 2 + index) * 0.001;
      bubble.position[2] += Math.cos(state.clock.elapsedTime * 2 + index) * 0.001;
    });
  });

  return (
    <group>
      {bubblesRef.current.map((bubble, index) => (
        <Sphere
          key={index}
          args={[bubble.size, 8, 8]}
          position={bubble.position}
        >
          <meshStandardMaterial
            color="#ffffff"
            transparent
            opacity={bubble.opacity}
            emissive="#ffffff"
            emissiveIntensity={0.2}
          />
        </Sphere>
      ))}
    </group>
  );
};

export default BubbleEffect; 