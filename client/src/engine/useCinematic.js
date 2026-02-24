import { useState } from 'react';

export default function useCinematic() {
    const [scene, setScene] = useState("boot");

    const nextScene = () => {
        if (scene === "boot") setScene("chapter1");
        else if (scene === "chapter1") setScene("chapter2");
    };

    return { scene, nextScene };
}