import React, { useState } from "react";

const SignUp = () => {
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: ""
    });

    const [message, setMessage] = useState("");

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(
                "http://localhost:4000/api/auth/register",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(form)
                }
            );

            const data = await response.json();

            if (!response.ok) {
                setMessage(data.message || "Registration failed");
                return;
            }

            setMessage("User registered successfully! 🎉");

            console.log(data);

            setForm({
                name: "",
                email: "",
                password: ""
            });

        } catch (error) {
            console.log(error);
            setMessage("Server connection failed");
        }
    };

    return (
        <div>
            <h1>Sign Up</h1>

            <form onSubmit={handleSubmit}>

                <label>Name:</label>
                <input
                    type="text"
                    name="name"
                    value={form.name}
                    placeholder="Enter your name"
                    onChange={handleChange}
                    required
                />

                <br />
                <br />

                <label>Email:</label>
                <input
                    type="email"
                    name="email"
                    value={form.email}
                    placeholder="Enter your email"
                    onChange={handleChange}
                    required
                />

                <br />
                <br />

                <label>Password:</label>
                <input
                    type="password"
                    name="password"
                    value={form.password}
                    placeholder="Enter your password"
                    onChange={handleChange}
                    required
                />

                <br />
                <br />

                <button type="submit">
                    Sign Up
                </button>

            </form>

            <p>{message}</p>
        </div>
    );
};

export default SignUp;