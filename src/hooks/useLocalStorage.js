import { useState, useEffect } from "react";

function useLocalStorage(llave, valorInicial) {
    const [valor, fijarValor] = useState(() => {
        const stored = localStorage.getItem(llave);
        return stored ? JSON.parse(stored) : valorInicial;

    });

    useEffect(() => {
        localStorage.setItem(llave, JSON.stringify(valor));
    }, [llave, valor]);

    return [valor, fijarValor];
}

export default useLocalStorage;