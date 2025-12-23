import { Canvas } from "@react-three/fiber";
import { Canvas_Home } from "../components/templates/Canva_Home";
import './Home.css';
import { HomeProvider } from "../provider/Home_provider";

export function Home() {
    return (
        <HomeProvider>
            <div className="DashBoard">
                <Canvas camera={{ position: [0, 0, 5] }}> {/* Cámara alejada */}
                    <Canvas_Home />
                </Canvas>
            </div>
        </HomeProvider>
    );
}