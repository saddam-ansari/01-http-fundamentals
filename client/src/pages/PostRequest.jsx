import React, { useState } from 'react'

const PostRequest = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [data, setData] = useState(null);
    const [status, setStatus] = useState(null);
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setData(null);
        setStatus(null);

        try {
            const response = await fetch("/api/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "X-Client-Name": "React Security Demo"
                },
                body: JSON.stringify({ username, password })
            });

            setStatus(response.status);

            const result = await response.json();
            setData(result);

        } catch (err) {
            setError(err)
        }
    }

    return (
        <div className='panel'>
            <h2>POST Request</h2>

            <p>Submit dummy credentials to the server.</p>

            <form onSubmit={handleSubmit}>
                <label htmlFor="username">Username</label>
                <input id="username" type="text" value={username} onChange={(e) => setUsername(e.target.value)} />

                <label htmlFor="password">Password</label>
                <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />

                <button type="submit">Login</button>
            </form>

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

export default PostRequest
