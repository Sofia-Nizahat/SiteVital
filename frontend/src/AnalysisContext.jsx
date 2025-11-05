

import { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';

const AnalysisContext = createContext();

export function AnalysisProvider({ children }) {
    const [analysisData, setAnalysisData] = useState(null);
    const [user, setUser] = useState(null); // State to hold the full user object
    const [assignedIssues, setAssignedIssues] = useState([]); 
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchContextData = async () => {
            setLoading(true);
            const token = localStorage.getItem('token'); 

            try {
                if (token) {
                    const res = await axios.get("http://localhost:5000/api/user/me", {
                        headers: { Authorization: `Bearer ${token}` }
                    });
                    
                    const userData = res.data.user;
                    
                    setUser(userData); 
                    
                    if (userData && userData.assignedIssues) {
                        setAssignedIssues(userData.assignedIssues);
                    }
                } else {

                    setUser(null);
                    setAssignedIssues([]);
                }

                setLoading(false);
            } catch (err) {
                console.error("Failed to fetch context data:", err);
            
                localStorage.removeItem('token'); 
                setError("Failed to load your tasks. Please log in.");
                setLoading(false);
                setUser(null); 
            }
        };

        fetchContextData();
    }, []); 

    const value = { analysisData, setAnalysisData, user, assignedIssues, loading, error };

    return (
        <AnalysisContext.Provider value={value}>
            {children}
        </AnalysisContext.Provider>
    );
}

export function useAnalysis() {
    const context = useContext(AnalysisContext);
    if (context === undefined) {
        throw new Error('useAnalysis must be used within an AnalysisProvider');
    }
    return context;
}