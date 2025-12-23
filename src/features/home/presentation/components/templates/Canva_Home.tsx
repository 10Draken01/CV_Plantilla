import { Suspense, useRef } from "react";
import Yo_Home from "../../../../../assets/Yo_Home.png";
import LCPT from "../../../../../assets/LCPT.mp4";
import { useHomeProvider } from "../../provider/Home_provider";
import { useFrame, type RootState } from "@react-three/fiber";
import { Image_3d } from "../atoms/image_3d";
import { Video_3d } from "../atoms/Video_3d";

export function Canvas_Home() {
    const { setPointer } = useHomeProvider();
    
    // ✅ useRef para evitar crear nuevos vectores en cada frame
    const lastPointerRef = useRef({ x: 0, y: 0 });

    useFrame((state: RootState) => {
        const { x, y } = state.pointer;
        
        // ✅ Solo actualiza si cambió (optimización de performance)
        if (lastPointerRef.current.x !== x || lastPointerRef.current.y !== y) {
            lastPointerRef.current = { x, y };
            setPointer(state.pointer); // setPointer ya clona internamente
        }
    });

    return (
        <>
            {/* Luces */}
            <ambientLight intensity={1} />
            <directionalLight position={[0, 5, 5]} intensity={0.2} />

            {/* Contenido 3D */}
            <Suspense fallback={null}>
                <Image_3d src={Yo_Home} />
                <Video_3d src={LCPT} x={2} z={-2} size={{ width: 1 }} />
            </Suspense>
        </>
    );
}