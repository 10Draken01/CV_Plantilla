// components/atoms/Video_3d.tsx
import { useVideoTexture } from '@react-three/drei';
import { BaseSticker3D, type BaseSticker3DProps } from './BaseSticker3D';

export interface Video3DProps extends Omit<BaseSticker3DProps, 'texture'> {
    src: string;
    loop?: boolean;
    autoPlay?: boolean;
}

export function Video_3d({ src, loop = true, autoPlay = true, ...props }: Video3DProps) {
    const texture = useVideoTexture(src, { 
        start: autoPlay, 
        loop 
    });
    return <BaseSticker3D {...props} texture={texture} />;
}