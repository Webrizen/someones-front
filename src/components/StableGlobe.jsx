import React, { useRef, useEffect, useState, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import ThreeGlobe from "three-globe";
import countries from "../data/globe.json";

// Helper function to validate coordinate data
const isValidCoordinate = (lat, lng) => {
  return typeof lat === 'number' && 
         typeof lng === 'number' && 
         !isNaN(lat) && 
         !isNaN(lng) && 
         lat >= -90 && lat <= 90 && 
         lng >= -180 && lng <= 180;
};

// Helper function to filter valid data
const filterValidData = (data) => {
  if (!Array.isArray(data)) return [];
  
  return data.filter(item => {
    return item && 
           isValidCoordinate(item.startLat, item.startLng) && 
           isValidCoordinate(item.endLat, item.endLng) &&
           typeof item.color === 'string';
  });
};

// Custom ThreeGlobe component for React Three Fiber
const Globe = React.forwardRef(({ data }, ref) => {
  const { scene } = useThree();
  const globeRef = useRef();
  const [isInitialized, setIsInitialized] = useState(false);

  // Filter and validate data
  const validData = useMemo(() => filterValidData(data), [data]);

  useEffect(() => {
    if (!globeRef.current) {
      globeRef.current = new ThreeGlobe();
      scene.add(globeRef.current);
    }

    if (ref) {
      ref.current = globeRef.current;
    }

    return () => {
      if (globeRef.current) {
        scene.remove(globeRef.current);
      }
    };
  }, [scene, ref]);

  useEffect(() => {
    if (!globeRef.current || isInitialized) return;

    try {
      const globe = globeRef.current;
      
      // Configure globe
      globe
        .hexPolygonsData(countries.features)
        .hexPolygonResolution(3)
        .hexPolygonMargin(0.7)
        .showAtmosphere(true)
        .atmosphereColor("#ffffff")
        .atmosphereAltitude(0.1)
        .hexPolygonColor(() => "rgba(255,255,255,0.7)");

      // Configure arcs with validated data
      if (validData.length > 0) {
        globe
          .arcsData(validData)
          .arcStartLat(d => d.startLat)
          .arcStartLng(d => d.startLng)
          .arcEndLat(d => d.endLat)
          .arcEndLng(d => d.endLng)
          .arcColor(d => d.color)
          .arcAltitude(d => d.arcAlt || 0.1)
          .arcStroke(() => [0.32, 0.28, 0.3][Math.round(Math.random() * 2)])
          .arcDashLength(0.9)
          .arcDashInitialGap(d => d.order || 1)
          .arcDashGap(15)
          .arcDashAnimateTime(2000);

        // Configure points with validated data
        globe
          .pointsData(validData)
          .pointColor(d => d.color)
          .pointsMerge(true)
          .pointAltitude(0.0)
          .pointRadius(2);
      } else {
        // If no valid data, set empty arrays
        globe.arcsData([]).pointsData([]);
      }

      // Configure rings - fix the color function issue
      globe
        .ringsData([])
        .ringColor(d => t => d.color) // Use the color string directly instead of calling it as a function
        .ringMaxRadius(3)
        .ringPropagationSpeed(3)
        .ringRepeatPeriod((2000 * 0.9) / 1);

      setIsInitialized(true);
    } catch (error) {
      console.error('Error initializing globe:', error);
    }
  }, [validData, isInitialized]);

  // Update rings periodically
  useEffect(() => {
    if (!globeRef.current || !isInitialized || validData.length === 0) return;

    const interval = setInterval(() => {
      try {
        const numbersOfRings = genRandomNumbers(0, validData.length, Math.floor((validData.length * 4) / 5));
        const points = validData.filter((d, i) => numbersOfRings.includes(i));
        globeRef.current.ringsData(points);
      } catch (error) {
        console.error('Error updating rings:', error);
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [validData, isInitialized]);

  // Remove the useFrame hook since ThreeGlobe handles its own rendering
  // The globe will render automatically when added to the scene

  return null;
});

const StableGlobe = React.memo(({ data, globeConfig }) => {
  const globeRef = useRef();
  
  // Memoize the scene and camera to prevent recreation
  const scene = useMemo(() => {
    const newScene = new THREE.Scene();
    newScene.fog = new THREE.Fog(0xffffff, 400, 2000);
    return newScene;
  }, []);
  
  const camera = useMemo(() => {
    return new THREE.PerspectiveCamera(50, 1.2, 180, 1800);
  }, []);

  return (
    <Canvas
      scene={scene}
      camera={camera}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
        stencil: false,
        depth: true,
        preserveDrawingBuffer: false,
        failIfMajorPerformanceCaveat: false,
        logarithmicDepthBuffer: false
      }}
      dpr={[1, 1]}
      performance={{ min: 0.9 }}
      frameloop="demand"
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
        gl.shadowMap.enabled = false;
        gl.shadowMap.type = THREE.BasicShadowMap;
        gl.autoClear = false;
        gl.sortObjects = false;
      }}
    >
      <ambientLight color="#ffffff" intensity={0.6} />
      <directionalLight
        color="#ffffff"
        position={new THREE.Vector3(-400, 100, 400)}
      />
      <directionalLight
        color="#ffffff"
        position={new THREE.Vector3(-200, 500, 200)}
      />
      <pointLight
        color="#ffffff"
        position={new THREE.Vector3(-200, 500, 200)}
        intensity={0.8}
      />
      <Globe ref={globeRef} data={data} />
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        minDistance={300}
        maxDistance={300}
        autoRotateSpeed={0.5}
        autoRotate={true}
        minPolarAngle={Math.PI / 3.5}
        maxPolarAngle={Math.PI - Math.PI / 3}
        enableDamping={true}
        dampingFactor={0.05}
        rotateSpeed={0.5}
      />
    </Canvas>
  );
});

// Helper function
function genRandomNumbers(min, max, count) {
  const arr = [];
  while (arr.length < count) {
    const r = Math.floor(Math.random() * (max - min)) + min;
    if (arr.indexOf(r) === -1) arr.push(r);
  }
  return arr;
}

export default StableGlobe; 