import { useRef, useEffect } from "react";
import * as THREE from "three";
import FOG from "vanta/dist/vanta.fog.min";
import "./App.css";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import StoryLoader from "./components/StoryLoader";
import StoryGenerator from "./components/StoryGenerator.jsx";
import StoriesList from "./components/StoriesList";

function App() {
    const vantaRef = useRef(null);
    const vantaEffect = useRef(null);

    useEffect(() => {
        if (!vantaEffect.current) {
            vantaEffect.current = FOG({
                el: vantaRef.current,
                THREE: THREE,
                mouseControls: true,
                touchControls: true,
                gyroControls: false,
                minHeight: 200.0,
                minWidth: 200.0,
                highlightColor: 0xff89ff,
                midtoneColor: 0xe1c8ff,
                lowlightColor: 0xff0076,
                baseColor: 0xf2deff,
                blurFactor: 0.39,
                speed: 1.2,
            });
        }
        return () => {
            if (vantaEffect.current) {
                vantaEffect.current.destroy();
                vantaEffect.current = null;
            }
        };
    }, []);

    return (
        <Router>
            <div
                ref={vantaRef}
                id="vanta-bg"
                style={{ minHeight: "200vh", width: "100vw" }}
            >
                <div className="app-container">
                <div className="navbar-div">
                    <Link to="/" className="nav-item">Home</Link>
                    <Link to="/stories" className="nav-item">All Stories</Link>
                </div>
                    <header>
                        <h1 className="main-title">StoryForge AI</h1>
                        <h3>Interactive Story Generator</h3>
                    </header>
                    <main>
                        <Routes>
                            <Route
                                path={"/story/:id"}
                                element={<StoryLoader />}
                            />
                            <Route path="/stories" element={<StoriesList />} />
                            <Route path={"/"} element={<StoryGenerator />} />
                        </Routes>
                    </main>
                </div>
            </div>
        </Router>
    );
}

export default App;
