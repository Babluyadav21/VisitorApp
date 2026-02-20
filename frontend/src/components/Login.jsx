import React, { useState } from "react";
import API from "../api";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

const Login = () => {
  const [form, setForm] = useState({ phone: "", password: "" });
  const [errors, setErrors] = useState({});
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();
  const user = useSelector((state) => state.user);

  // Handle input change
  const handleChange = (e) => {
    let { name, value } = e.target;

    if (name === "phone") {
      value = value.replace(/\D/g, "").slice(0, 10); // Only digits & max 10
    }

    setForm({ ...form, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  // Validation
  const validate = () => {
    const newErrors = {};
    if (!form.phone.trim()) {
      newErrors.phone = "Phone is required";
    } else if (form.phone.length !== 10) {
      newErrors.phone = "Phone must be exactly 10 digits";
    }
    if (!form.password.trim()) {
      newErrors.password = "Password is required";
    }
    return newErrors;
  };

  // Submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      const res = await API.post("/auth/login", form);

      // Save token
      localStorage.setItem("token", res.data.token);

      // OPTIONAL: If you want to log visit each login
      try {
        await API.post("/visitors", {
          phone: form.phone,
          name: user?.name || res.data?.user?.name || "Guest User"
        });
      } catch (visitErr) {
        console.warn("Visit logging skipped:", visitErr.response?.data?.msg);
      }

      setMsg(res.data.msg || "Login Successful!");
      navigate("/dashboard");
    } catch (err) {
      setMsg(err.response?.data?.msg || "Login failed. Please try again.");
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1920&q=80')",
      }}
    >
      <div className="bg-white/20 backdrop-blur-md shadow-2xl rounded-2xl p-10 w-full max-w-md border border-white/30">
        <h2 className="text-2xl font-extrabold text-center text-black mb-6 drop-shadow-md">
          Welcome Back
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Phone Field */}
          <div>
            <input
              name="phone"
              placeholder="Phone Number"
              value={form.phone}
              onChange={handleChange}
              className="w-full p-3 bg-white/80 border text-black border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              maxLength="10"
            />
            {errors.phone && (
              <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
            )}
          </div>

          {/* Password Field */}
          <div>
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              className="w-full p-3 bg-white/80 border text-black border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">{errors.password}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold py-3 rounded-lg hover:from-purple-600 hover:to-blue-500 transition-transform transform"
          >
            Login
          </button>
        </form>

        {msg && (
          <p
            className={`mt-4 text-center font-semibold ${
              msg.toLowerCase().includes("success")
                ? "text-green-200"
                : "text-red-300"
            }`}
          >
            {msg}
          </p>
        )}

        <p className="mt-6 text-center text-white">
          Don’t have an account?{" "}
          <Link to="/register" className="text-yellow-300 font-semibold hover:underline">
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
