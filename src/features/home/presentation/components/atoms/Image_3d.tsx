// components/atoms/Image_3d.tsx
import { useTexture } from '@react-three/drei';
import { BaseSticker3D, type BaseSticker3DProps } from './BaseSticker3D';

export interface Image3DProps extends Omit<BaseSticker3DProps, 'texture'> {
    src: string;
}

export function Image_3d(props: Image3DProps) {
    const texture = useTexture(props.src);
    return <BaseSticker3D {...props} texture={texture} />;
}