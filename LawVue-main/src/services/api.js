const API_URL= "http://localhost:3000/api";
export async function getClint() { 
    const response = await fetch(`${API_URL}/clients`);
    return await response.json();
    
}