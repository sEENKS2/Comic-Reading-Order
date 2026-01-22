import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getArcDetails, getArcIssues } from '../services/metronAPI';

function ArcDetail() {
    const { arcId } = useParams();
    const navigate = useNavigate();
    const [arcDetails, setArcDetails] = useState({});
    const [arcIssues, setArcIssues] = useState([]);
    const [loading, setLoading] = useState(false);

    const fetchArcId = async (arcId) => {
        try {
            setLoading(true);
            const arcDetails = await getArcDetails(arcId);
            setArcDetails(arcDetails);
            
            const arcIssues = await getArcIssues(arcId);
            setArcIssues(arcIssues);
        } catch (error) {
            console.error('Error al buscar', error);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => { 
        fetchArcId(arcId);
    }, [arcId]);

    return (
        <div className="container">
            {loading && <p className="loading">Cargando...</p>}
            
            {!loading && (
                <>
                    <div className="arc-detail-container">
                        <div className="arc-header">
                            <img 
                                className="arc-image"
                                src={arcDetails.image} 
                                alt={arcDetails.name}
                            />
                            <div className="arc-info">
                                <h1>{arcDetails.name}</h1>
                                <p>{arcDetails.desc}</p>
                            </div>
                        </div>
                    </div>

                    <div className="arc-detail-container issues-section">
                        <h2>Issues ({arcIssues.length})</h2>
                        <ul className="issues-grid">
                            {arcIssues.map((issue) => (
                                <li 
                                    key={issue.id} 
                                    className="issue-card"
                                    onClick={() => navigate(`/issue/${issue.id}`)}
                                >
                                    <img src={issue.image} alt={issue.issue} />
                                    <p>{issue.issue}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </>
            )}
        </div>
    );
}

export default ArcDetail;