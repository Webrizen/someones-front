import { useState, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, useGLTF } from '@react-three/drei';
import { Html, useProgress } from '@react-three/drei';

// Loading component
function Loader() {
    const { progress } = useProgress();
    return (
        <Html center>
            <div className="flex flex-col items-center justify-center bg-black bg-opacity-50 p-6 rounded-lg">
                <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-500 rounded-full animate-spin mb-4"></div>
                <p className="text-white text-lg font-semibold">
                    Loading... {Math.round(progress)}%
                </p>
            </div>
        </Html>
    );
}

// 3D Model component with scale adjustment
function Model({ modelPath }) {
    const { scene } = useGLTF(modelPath);

    // Adjust scale if model is too large or too small
    return <primitive object={scene} scale={0.5} position={[0, 0, 0]} />;
}

// Main Globe3D component with better camera settings
export default function Globe3D({ modelPath }) {
    const [loading, setLoading] = useState(true);

    return (
        <div className="w-full h-[50vh] relative">
            {loading && (
                <div className="absolute inset-0 flex items-center justify-center bg-white bg-opacity-80 z-10">
                    <div className="flex flex-col items-center">
                        <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-500 rounded-full animate-spin mb-4"></div>
                        <p className="text-gray-700 font-semibold">Loading 3D model...</p>
                    </div>
                </div>
            )}

            <Canvas
                camera={{
                    position: [0, 0, 75],
                    fov: 50,
                    near: 0.1,
                    far: 1000
                }}
                onCreated={() => setLoading(false)}
            >
                <Suspense fallback={<Loader />}>
                    <ambientLight intensity={0.5} />
                    <directionalLight position={[10, 10, 5]} intensity={1} />

                    <Model modelPath={modelPath} />

                    <OrbitControls
                        enableZoom={true}
                        enablePan={true}
                        enableDamping={true}
                        dampingFactor={0.25}
                        enableRotate={true}
                    />
                </Suspense>
            </Canvas>
        </div>
    );
}