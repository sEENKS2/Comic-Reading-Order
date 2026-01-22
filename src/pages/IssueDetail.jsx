import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getIssueDetails } from '../services/metronAPI';

function IssueDetail() {
    const { issueId } = useParams();
    const [issueDetails, setIssueDetails] = useState({});
    const [loading, setLoading] = useState(false);

    const fetchIssueId = async (issueId) => {
        try {
            setLoading(true);
            const issueDetails = await getIssueDetails(issueId);
            setIssueDetails(issueDetails);
        } catch (error) {
            console.error('Error al buscar', error);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => { 
        fetchIssueId(issueId);
    }, [issueId]);

    return (
        <div className="container">
            {loading && <p className="loading">Cargando...</p>}
            
            {!loading && (
                <div className="issue-detail-container">
                    <div className="issue-header">
                        <img 
                            className="issue-cover"
                            src={issueDetails.image} 
                            alt={issueDetails.name} 
                        />
                        <div className="issue-info">
                            <h1>{issueDetails.name}</h1>
                            <p>{issueDetails.desc}</p>
                        </div>
                    </div>
                    
                    <div className="credits-section">
                        <h3>Credits</h3>
                        <ul>
                            {issueDetails.credits?.map((credit) => (
                                <li key={credit.id}>
                                    <strong>{credit.creator}</strong> - {credit.role.map(r => r.name).join(', ')}
                                </li>
                            ))}
                        </ul>
                    </div>
                    
                    <div className="characters-section">
                        <h3>Characters</h3>
                        <ul>
                            {issueDetails.characters?.map((character) => (
                                <li key={character.id}>{character.name}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            )}
        </div>
    );
}

export default IssueDetail;