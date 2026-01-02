

async function testConnection() {
    try {
        console.log("Testing connection to http://127.0.0.1:5000/api/products...");
        const res = await fetch('http://127.0.0.1:5000/api/products');
        console.log("Status:", res.status);
        if (res.ok) {
            console.log("Success! Backend is reachable.");
            const data = await res.json();
            console.log("Data sample:", JSON.stringify(data).substring(0, 100));
        } else {
            console.log("Failed with status:", res.status);
        }
    } catch (error) {
        console.error("Connection failed:", error.message);
    }
}

testConnection();
