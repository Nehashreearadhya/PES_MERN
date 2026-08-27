import React, { useState } from "react";
import axios from "axios";

const SignIn = () => {
    const [form, setForm] = useState({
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
            const response = await axios.post(
                "http://localhost:4000/api/auth/login",
                form
            );

            console.log(response.data);

            // Save JWT token
            localStorage.setItem("token", response.data.token);

            setMessage("Login successful ✅");

        } catch (error) {
            console.log(error);

            setMessage(
                error.response?.data?.message || "Login failed ❌"
            );
        }
    };

    return (
        <div>
            <h1>Sign In</h1>

            <form onSubmit={handleSubmit}>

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
                    Sign In
                </button>

            </form>

            <p>{message}</p>
        </div>
    );
};

export default SignIn;