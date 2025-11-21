const ENV = import.meta.env;

const API_URL = `http://${ENV.VITE_API_HOST}:${ENV.VITE_API_PORT}${ENV.VITE_API_BASE}`;

export async function sumar(num1,num2) {
    const res = await fetch(`${API_URL}`,
        {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({
                "num1": num1,
                "num2":num2
            }),

        });
    const data = await res.json().catch(() => null);
    if (!res.ok) throw new Error(data?.text || `HTTP ${res.status}`);
    return data.result
}

