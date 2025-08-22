import React, { useState, useEffect } from 'react';
import { useGLTF } from '@react-three/drei';

const SimpleModelLoader = ({ modelPath }) => {
  const [error, setError] = useState(null);
  const [loaded, setLoaded] = useState(false);

  try {
    const { scene } = useGLTF(modelPath);
    
    useEffect(() => {
      if (scene) {
        setLoaded(true);
        console.log('Model loaded successfully:', scene);
        console.log('Model children:', scene.children);
        console.log('Model position:', scene.position);
        console.log('Model scale:', scene.scale);
        console.log('Model rotation:', scene.rotation);
      }
    }, [scene]);

    if (!scene) {
      return <mesh><boxGeometry args={[0.5, 0.5, 0.5]} /><meshStandardMaterial color="yellow" /></mesh>;
    }

    return (
      <primitive 
        object={scene} 
        position={[0, 0, 0]}
        scale={[5, 5, 5]}
        rotation={[0, 0, 0]}
      />
    );
  } catch (err) {
    console.error('Error loading model:', err);
    setError(err.message);
    return <mesh><boxGeometry args={[0.5, 0.5, 0.5]} /><meshStandardMaterial color="orange" /></mesh>;
  }
};

export default SimpleModelLoader; 