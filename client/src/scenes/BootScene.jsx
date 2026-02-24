import { useEffect } from 'react';

export default function BootScene({ onComplete }) {
    useEffect(() => {
        const timer = setTimeout(() => {
            onComplete();
        }, 4000);

        return () => clearTimeout(timer);
    }, [onComplete]);

    return (
        <div className="scene boot">
            <h1>INITIALIZING CINEMATIC SYSTEM...</h1>
        </div>
    );
}