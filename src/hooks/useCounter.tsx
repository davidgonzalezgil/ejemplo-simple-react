import { useState } from "react";

export function useCounter(initialValue: number = 0) {
    const [cont, setCont] = useState(initialValue);

    function increment() {
        setCont(prev => prev + 1);
    }

    function decrement() {
        setCont(prev => prev - 1);
    }

    function reset() {
        setCont(initialValue);
    }

    return { cont, increment, decrement, reset };
}