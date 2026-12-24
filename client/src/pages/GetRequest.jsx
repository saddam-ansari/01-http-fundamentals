import React, { useState } from 'react'

const GetRequest = () => {
    const [data, setData] = useState(null);
    const [status, setStatus] = useState(null);
    const [error, setError] = useState("");

    const fetchUser = async () => {
        setError("");
        setData(null);
        setStatus(null);

        try {
            const response = await fetch("/api/user");
            setStatus(response.status);

            const result = await response.json();
            setData(result)

        } catch (err) {
            setError(err)
        }
    }

    return (
        <div className='panel'>
            <h2>GET Request</h2>
            <p>Retrieve user information from the server.</p>

            <button onClick={fetchUser}>Fetch User</button>

            {status !== null && (
                <p>HTTP Status: {status}</p>
            )}

            {data && (
                <pre>{JSON.stringify(data, null, 2)}</pre>
            )}

            {error && <p className='error'>{error}</p>}
        </div>
    )
}

export default GetRequest
