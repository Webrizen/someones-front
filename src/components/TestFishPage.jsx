import React, { useState } from 'react';
import { Canvas } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import Dolphin from './Dolphin';
import SimpleModelLoader from './SimpleModelLoader';

const TestFishPage = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [fishSwimming, setFishSwimming] = useState(false);
  const [swimProgress, setSwimProgress] = useState(0);
  const [fishPosition, setFishPosition] = useState('logo');
  const [modelLoaded, setModelLoaded] = useState(false);
  const [modelError, setModelError] = useState(null);

  const fishConfig = {
    position: [0, 0, 0],
    rotation: [0, 0, 0],
    scale: 1.0,
    tiltAmount: 0.1,
    zIndex: 1000
  };

  const handleFishSwim = () => {
    setFishSwimming(true);
    setFishPosition('swimming');
    
    const startTime = performance.now();
    const duration = 4000;
    
    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      const smoothProgress = progress < 0.5 
        ? 4 * progress * progress * progress 
        : 1 - Math.pow(-2 * progress + 2, 3) / 2;
      
      setSwimProgress(smoothProgress);
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setTimeout(() => {
          setFishPosition('logo');
          setFishSwimming(false);
          setSwimProgress(0);
        }, 1000);
      }
    };
    
    requestAnimationFrame(animate);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[var(--color-muted-green)] to-[var(--color-soft-blue)] relative overflow-hidden">
      {/* Header */}
      <div className="relative z-20 p-8">
        <div className="container mx-auto">
          <h1 className="text-4xl font-bold text-white mb-4">🐟 Test Fish Page</h1>
          <p className="text-white/80 mb-6">Testing the stylized fish model in isolation</p>
          <button 
            onClick={handleFishSwim}
            className="bg-white text-[var(--color-muted-green)] px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors"
          >
            Animate Fish
          </button>
        </div>
      </div>

      {/* Fish Canvas */}
      <div className='fixed w-full h-full pointer-events-none' style={{ zIndex: fishConfig.zIndex }}>
        <Canvas camera={{ position: [0, 0, 5], fov: 50 }} shadows>
          <Environment preset="city" />
          {/* Test box to verify 3D scene is working */}
          <mesh position={[3, 0, -2]}>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color="red" />
          </mesh>
          <Dolphin
            modelPath="/stylized_fish_model.glb"
            scrollProgress={scrollProgress}
            startPosition={[0, 0, 0]}
            endPosition={[0, 0, 0]}
            startRotation={[0, 0, 0]}
            endRotation={[0, 0, 0]}
            tiltAmount={fishConfig.tiltAmount}
            scale={fishConfig.scale}
            positionOverride={fishConfig.position}
            rotationOverride={fishConfig.rotation}
            onLoadProgress={(progress) => {
              console.log('Model loading progress:', progress);
            }}
            onLoadStatus={(status) => {
              console.log('Model load status:', status);
              if (status === 'loaded') {
                setModelLoaded(true);
              } else if (status === 'error') {
                setModelError('Failed to load model');
              }
            }}
          />
          
          {/* Fallback test with working model */}
          <Dolphin
            modelPath="/baby_smiling_tuna.glb"
            scrollProgress={scrollProgress}
            startPosition={[2, 0, 0]}
            endPosition={[2, 0, 0]}
            startRotation={[0, 0, 0]}
            endRotation={[0, 0, 0]}
            tiltAmount={fishConfig.tiltAmount}
            scale={0.0025}
            positionOverride={[2, 0, 0]}
            rotationOverride={fishConfig.rotation}
            onLoadProgress={() => {}}
            onLoadStatus={() => {}}
          />
          
          {/* Simple model loader test */}
          <SimpleModelLoader modelPath="/stylized_fish_model.glb" />
        </Canvas>
      </div>

      {/* Info Panel */}
      <div className="fixed bottom-8 left-8 bg-white/90 backdrop-blur-sm rounded-2xl p-6 max-w-md z-30">
        <h3 className="text-lg font-semibold text-gray-800 mb-3">Fish Model Info</h3>
        <div className="space-y-2 text-sm text-gray-600">
          <p><strong>Model:</strong> stylized_fish_model.glb</p>
          <p><strong>Position:</strong> {JSON.stringify(fishConfig.position)}</p>
          <p><strong>Scale:</strong> {fishConfig.scale}</p>
          <p><strong>Fish Swimming:</strong> {fishSwimming ? 'Yes' : 'No'}</p>
          <p><strong>Fish Position:</strong> {fishPosition}</p>
          <p><strong>Swim Progress:</strong> {(swimProgress * 100).toFixed(1)}%</p>
          <p><strong>Model Loaded:</strong> {modelLoaded ? 'Yes' : 'No'}</p>
          <p><strong>Model Error:</strong> {modelError || 'None'}</p>
        </div>
      </div>

      {/* Back Button */}
      <a 
        href="/"
        className="fixed top-8 right-8 bg-white/90 backdrop-blur-sm text-[var(--color-muted-green)] px-6 py-3 rounded-full font-semibold hover:bg-white transition-colors z-30"
      >
        ← Back to Home
      </a>
    </div>
  );
};

export default TestFishPage; 