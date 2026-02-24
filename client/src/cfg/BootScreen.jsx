import { useState, useEffect } from 'react'

const lines = [
    "Initializing Matrix OS...",
    "Loading kernel modules...",
    "Bypassing firewall...",
    "Decrypting secure channel...",
    "Access Granted.",
];

export default function BootScreen({ onComplete }) {
    const [displayed, setDisplayed] = useState([]);

    useEffect(() => {
        let i = 0;
        const interval = setInterval(() => {
            setDisplayed((prev) => [...prev, lines[i]]);
            i++;
            if (i === lines.length) {
                clearInterval(interval);
                setTimeout(onComplete, 1000);
            }
        }, 800);

        return () => clearInterval(interval);
    }, [onComplete]);
    
    return (
        <div className="boot-screen">
            {displayed.map((line, idx) => (
                <p key={idx}>{line}</p>
            ))}
        </div>
    );
}