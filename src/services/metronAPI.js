const BASE_URL = '/api';

export const searchArcs = async (query) => {
    try {
        let url = `${BASE_URL}/arc/?name=${query}`;
        let response = await fetch(url);

        if(!response.ok) {
            throw new Error('Error al buscar arcos');
        }

        const data = await response.json();
        return data.results;
    } catch (error) {
        console.error('Error en searcharcs:', error);
        throw error;
    }
};

export const getArcDetails = async (arcId) => {
    try{
        let url = `${BASE_URL}/arc/${arcId}/`;
        let response = await fetch(url);

        if(!response.ok){
            throw new Error('Error al buscar detalles del arco');
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error en getArcDetails', error);
        throw error;
    }
};

export const getArcIssues = async (arcId) => {
    try{
        let url = `${BASE_URL}/arc/${arcId}/issue_list/`;
        let response = await fetch(url);

        if(!response.ok) {
            throw new Error('Error al buscar issues del arco');
        }

        const data = await response.json();
        return data.results;
    } catch (error) {
        console.error('Error en getArcIssues', error);
        throw error;
    }
};

export const getIssueDetails = async (issueId) => {
    try{
        let url = `${BASE_URL}/issue/${issueId}/`;
        let response = await fetch(url);

        if(!response.ok) {
            throw new Error('Error al buscar issue');
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error en getIssueDetails', error);
        throw error;
    }
};