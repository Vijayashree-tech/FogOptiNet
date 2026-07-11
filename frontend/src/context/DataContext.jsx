import { createContext, useState } from "react";

export const DataContext = createContext();

export function DataProvider({ children }) {

    const [history, setHistory] = useState([]);

    const addPrediction = (prediction) => {

        setHistory(prev => [prediction, ...prev]);

    };

    return (

        <DataContext.Provider value={{
            history,
            addPrediction
        }}>

            {children}

        </DataContext.Provider>

    );

}