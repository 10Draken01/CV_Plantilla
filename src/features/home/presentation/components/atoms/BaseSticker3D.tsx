// components/atoms/BaseSticker_3d.tsx
import { useThree } from '@react-three/fiber';
import { useEffect, useState, useRef } from 'react';
import * as THREE from 'three';
import { useHomeProvider } from '../../provider/Home_provider';

export interface BaseSticker3DProps {
    texture: THREE.Texture;
    x?: number;
    y?: number;
    z?: number;
    size?: {
        width?: number;
        height?: number;
    };
    rotationIntensity?: number;
}

export function BaseSticker3D({ 
    texture,
    x = 0, 
    y = 0, 
    z = 0, 
    size,
    rotationIntensity = Math.PI / 10 
}: BaseSticker3DProps) {
    const { viewport } = useThree();
    const { pointer } = useHomeProvider();
    const meshRef = useRef<THREE.Mesh>(null);
    
    const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

    // Calcular dimensiones
    useEffect(() => {
        if (!texture?.image) return;

        const naturalWidth = texture.width;
        const naturalHeight = texture.height;

        if (!naturalWidth || !naturalHeight) return;

        const aspectRatio = naturalHeight / naturalWidth;

        if (size?.width && size?.height) {
            setDimensions({ width: size.width, height: size.height });
        } else if (size?.width) {
            setDimensions({ 
                width: size.width, 
                height: size.width * aspectRatio 
            });
        } else if (size?.height) {
            setDimensions({ 
                width: size.height / aspectRatio, 
                height: size.height 
            });
        } else {
            const width = viewport.width * 0.2;
            setDimensions({ 
                width, 
                height: width * aspectRatio 
            });
        }
    }, [size, viewport.width, texture]);

    // Animar rotación
    useEffect(() => {
        if (!meshRef.current) return;

        const mesh = meshRef.current;
        const targetRotationY = pointer.x * rotationIntensity;
        const targetRotationX = -pointer.y * rotationIntensity;

        const lerpFactor = 0.1;
        mesh.rotation.x += (targetRotationX - mesh.rotation.x) * lerpFactor;
        mesh.rotation.y += (targetRotationY - mesh.rotation.y) * lerpFactor;

    }, [pointer, rotationIntensity]);

    if (dimensions.width === 0) return null;

    return (
        <mesh position={[x, y, z]} ref={meshRef}>
            <planeGeometry args={[dimensions.width, dimensions.height]} />
            <meshStandardMaterial map={texture} transparent={true} />
        </mesh>
    );
}