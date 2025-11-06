import React, { useRef, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

interface VR360PlayerProps {
  videoUrl: string;
  onReady?: () => void;
  onError?: (error: Error) => void;
  enableDeviceOrientation?: boolean;
}

function VideoSphere({ videoUrl, onReady, onError }: { videoUrl: string; onReady?: () => void; onError?: (error: Error) => void }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const textureRef = useRef<THREE.VideoTexture | null>(null);
  const { camera } = useThree();

  useEffect(() => {
    // Create video element
    const video = document.createElement('video');
    video.src = videoUrl;
    video.crossOrigin = 'anonymous';
    video.loop = true;
    video.muted = false;
    video.playsInline = true;
    video.setAttribute('playsinline', 'true');
    video.setAttribute('webkit-playsinline', 'true');
    
    videoRef.current = video;

    // Create video texture
    const texture = new THREE.VideoTexture(video);
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.format = THREE.RGBFormat;
    textureRef.current = texture;

    // Set up camera
    camera.position.set(0, 0, 0.1);
    camera.lookAt(0, 0, 0);

    // Handle video events
    const handleCanPlay = () => {
      video.play().then(() => {
        onReady?.();
      }).catch((err) => {
        console.error('Error playing video:', err);
        onError?.(err);
      });
    };

    const handleError = (err: Event) => {
      console.error('Video error:', err);
      onError?.(new Error('Failed to load video'));
    };

    video.addEventListener('canplay', handleCanPlay);
    video.addEventListener('error', handleError);

    return () => {
      video.removeEventListener('canplay', handleCanPlay);
      video.removeEventListener('error', handleError);
      video.pause();
      video.src = '';
      texture.dispose();
    };
  }, [videoUrl, camera, onReady, onError]);

  return (
    <mesh ref={meshRef} scale={[-1, 1, 1]}>
      <sphereGeometry args={[500, 60, 40]} />
      <meshBasicMaterial
        map={textureRef.current}
        side={THREE.BackSide}
        toneMapped={false}
      />
    </mesh>
  );
}

function DeviceOrientationControls() {
  const { camera } = useThree();
  const [isSupported, setIsSupported] = useState(false);
  const [permission, setPermission] = useState<'granted' | 'denied' | 'prompt'>('prompt');

  useEffect(() => {
    // Check if DeviceOrientation is supported
    if (typeof DeviceOrientationEvent !== 'undefined') {
      setIsSupported(true);

      // Request permission for iOS 13+
      if (typeof (DeviceOrientationEvent as any).requestPermission === 'function') {
        (DeviceOrientationEvent as any).requestPermission()
          .then((response: string) => {
            setPermission(response as 'granted' | 'denied');
          })
          .catch(console.error);
      } else {
        setPermission('granted');
      }
    }
  }, []);

  useEffect(() => {
    if (!isSupported || permission !== 'granted') return;

    const euler = new THREE.Euler(0, 0, 0, 'YXZ');
    const quaternion = new THREE.Quaternion();

    const handleOrientation = (event: DeviceOrientationEvent) => {
      if (event.alpha === null || event.beta === null || event.gamma === null) return;

      const alpha = THREE.MathUtils.degToRad(event.alpha || 0);
      const beta = THREE.MathUtils.degToRad(event.beta || 0);
      const gamma = THREE.MathUtils.degToRad(event.gamma || 0);

      euler.set(beta, alpha, -gamma);
      quaternion.setFromEuler(euler);
      camera.quaternion.copy(quaternion);
    };

    window.addEventListener('deviceorientation', handleOrientation);

    return () => {
      window.removeEventListener('deviceorientation', handleOrientation);
    };
  }, [camera, isSupported, permission]);

  return null;
}

export const VR360Player: React.FC<VR360PlayerProps> = ({
  videoUrl,
  onReady,
  onError,
  enableDeviceOrientation = true,
}) => {
  const [showPermissionButton, setShowPermissionButton] = useState(false);

  useEffect(() => {
    // Check if we need to show permission button for iOS
    if (
      typeof DeviceOrientationEvent !== 'undefined' &&
      typeof (DeviceOrientationEvent as any).requestPermission === 'function'
    ) {
      setShowPermissionButton(true);
    }
  }, []);

  const requestPermission = async () => {
    try {
      const response = await (DeviceOrientationEvent as any).requestPermission();
      if (response === 'granted') {
        setShowPermissionButton(false);
      }
    } catch (error) {
      console.error('Error requesting device orientation permission:', error);
    }
  };

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      {showPermissionButton && (
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            zIndex: 1000,
            background: 'rgba(0, 0, 0, 0.8)',
            padding: '20px',
            borderRadius: '10px',
            color: 'white',
            textAlign: 'center',
          }}
        >
          <p style={{ marginBottom: '15px' }}>
            Enable device motion for VR experience
          </p>
          <button
            onClick={requestPermission}
            style={{
              padding: '10px 20px',
              background: '#0066cc',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              fontSize: '16px',
            }}
          >
            Enable Motion Controls
          </button>
        </div>
      )}
      <Canvas
        camera={{ fov: 75, near: 0.1, far: 1000 }}
        style={{ width: '100%', height: '100%' }}
      >
        <VideoSphere videoUrl={videoUrl} onReady={onReady} onError={onError} />
        {enableDeviceOrientation && <DeviceOrientationControls />}
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          rotateSpeed={-0.5}
          enableDamping
          dampingFactor={0.1}
        />
      </Canvas>
      <div
        style={{
          position: 'absolute',
          bottom: '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          background: 'rgba(0, 0, 0, 0.7)',
          color: 'white',
          padding: '10px 20px',
          borderRadius: '20px',
          fontSize: '14px',
          pointerEvents: 'none',
        }}
      >
        🎮 Drag to look around • Move device for VR
      </div>
    </div>
  );
};

export default VR360Player;
