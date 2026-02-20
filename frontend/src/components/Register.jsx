import React, { useState } from "react";
import API from "../api";
import { Link } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";

const Register = () => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    password: "",
    flatNo: "",
    role: "resident",
  });

  const [errors, setErrors] = useState({});
  const [msg, setMsg] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // ✅ Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "phone") {
      if (!/^\d*$/.test(value)) return;
      if (value.length > 10) return;
    }

    if (name === "name") {
      if (!/^[a-zA-Z\s]*$/.test(value)) return;
    }

    setForm({ ...form, [name]: value });

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  // ✅ Validate single field
  const validateField = (name, value) => {
    let error = "";

    if (name === "name" && !value.trim()) error = "Full Name is required.";
    if (name === "phone" && !/^[0-9]{10}$/.test(value))
      error = "Enter a valid 10-digit phone number.";
    if (name === "password" && value.length < 6)
      error = "Password must be at least 6 characters.";
    if (name === "flatNo" && !value.trim())
      error = "Flat Number is required.";

    return error;
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    const error = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  // ✅ Validate all fields before submit
  const validateAll = () => {
    const newErrors = {};
    for (const field of ["name", "phone", "password", "flatNo"]) {
      const error = validateField(field, form[field]);
      if (error) newErrors[field] = error;
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ✅ Compute if form has basic valid data
  const isFormValid =
    form.name.trim() &&
    /^[0-9]{10}$/.test(form.phone) &&
    form.password.length >= 6 &&
    form.flatNo.trim();

  // ✅ Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");

    console.log("Submitting form:", form); // Debug check

    if (!validateAll()) return;

    try {
      setLoading(true);
      const res = await API.post("/auth/register", form);
      setMsg(res.data.msg || "Registered successfully!");
      setForm({
        name: "",
        phone: "",
        password: "",
        flatNo: "",
        role: "resident",
      });
      setErrors({});
    } catch (err) {
      setMsg(err.response?.data?.msg || "Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="h-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1920&q=80')",
      }}
    >
      <div className="bg-white/20 backdrop-blur-md shadow-2xl rounded-2xl p-10 w-full max-w-lg border border-white/30">
        <h2 className="text-2xl text-black font-extrabold text-center mb-6">
          Create Your Account
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name */}
          <div>
            <input
              name="name"
              value={form.name}
              placeholder="Full Name"
              onChange={handleChange}
              onBlur={handleBlur}
              className={`w-full p-3 bg-white/90 text-black border rounded-lg focus:outline-none focus:ring-2 transition 
${errors.name ? "border-red-500 focus:ring-red-400" : "border-blue-300 focus:ring-blue-500"}`}
            />
            {errors.name && <p className="text-red-600 text-sm">{errors.name}</p>}
          </div>

          {/* Phone */}
          <div>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              maxLength="10"
              inputMode="numeric"
              placeholder="Phone Number"
              onChange={handleChange}
              onBlur={handleBlur}
              className={`w-full p-3 bg-white/90 text-black border rounded-lg focus:outline-none focus:ring-2 transition 
${errors.phone ? "border-red-500 focus:ring-red-400" : "border-blue-300 focus:ring-blue-500"}`}
            />
            {errors.phone && <p className="text-red-600 text-sm">{errors.phone}</p>}
          </div>

          {/* Password */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={form.password}
              placeholder="Password"
              onChange={handleChange}
              onBlur={handleBlur}
              className={`w-full p-3 bg-white/90 text-black border rounded-lg focus:outline-none focus:ring-2 transition 
${errors.password ? "border-red-500 focus:ring-red-400" : "border-blue-300 focus:ring-blue-500"}`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-1 top-1 text-gray-600 !bg-white"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
            {errors.password && (
              <p className="text-red-600 text-sm">{errors.password}</p>
            )}
          </div>
          

          {/* Flat Number */}
          <div>
            <input
            type="number"
              name="flatNo"
              value={form.flatNo}
              maxLength="3"
              inputMode="numeric"
              placeholder="Flat Number"
              onChange={handleChange}
              onBlur={handleBlur}
              className={`w-full p-3 bg-white/90 text-black border rounded-lg focus:outline-none focus:ring-2 transition 
${errors.flatNo ? "border-red-500 focus:ring-red-400" : "border-blue-300 focus:ring-blue-500"}`}
            />
            {errors.flatNo && (
              <p className="text-red-600 text-sm">{errors.flatNo}</p>
            )}
          </div>

          {/* Role */}
          <select
            name="role"
            value={form.role}
            onChange={handleChange}
            className="w-full p-3 bg-white/80 border text-black border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="resident">Resident</option>
            <option value="visitor">Visitor</option>
          </select>

          {/* Submit */}
          <button
            type="submit"
            disabled={!isFormValid || loading}
            className={`w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold py-3 rounded-lg transition-transform transform ${
              isFormValid && !loading
                ? "hover:from-purple-600 hover:to-blue-500"
                : "opacity-50 cursor-not-allowed"
            }`}
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        {msg && (
          <p className="mt-4 text-center text-green-200 font-semibold">{msg}</p>
        )}

        <p className="mt-6 text-center text-white">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-yellow-300 font-semibold hover:underline"
          >
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
