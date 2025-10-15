"use client";
import Link from "next/link";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { toast } from "react-hot-toast";

export default function LoginPage() {
  const router = useRouter();
  const [user, setUser] = React.useState({
    email: "",
    password: "",
  });
  const [buttonDisabled, setButtonDisabled] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  const onLogin = async () => {
    try {
      setLoading(true);
      const response = await axios.post("/api/users/login", user);
      console.log("Login success", response.data);
      toast.success("Login success");
      router.push("/profile");
    } catch (error: any) {
      console.log("Login failed", error.message);
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user.email.length > 0 && user.password.length > 0) {
      setButtonDisabled(false);
    } else {
      setButtonDisabled(true);
    }
  }, [user]);

  return (
    <div
      className="
      flex flex-col
      items-center justify-center min-h-screen py-2 "
    >
      <h1 className="text-2xl font-bold mb-4">
        {loading ? "Processing" : "Login"}
      </h1>
      <hr />
      <div className="flex flex-col ">
        <label htmlFor="email">Email:</label>
        <input
          className=" p-2 border bg-amber-50 text-gray-900 rounded-lg mb-4 focus:outline-none focus:border-gray-600"
          type="text"
          id="email"
          value={user.email}
          onChange={(e) => setUser({ ...user, email: e.target.value })}
          placeholder="email"
        />
        <label htmlFor="password">Password:</label>
        <input
          className="border bg-amber-50 text-gray-900 p-2 rounded-lg mb-4 focus:outline-none focus:border-gray-600"
          type="text"
          id="password"
          value={user.password}
          onChange={(e) => setUser({ ...user, password: e.target.value })}
          placeholder="password"
        />
        <button
          onClick={onLogin}
          className=" border border-gray-300
          mb-4 focus:outline-none
         focus:border-gray-600
         p-2 rounded-lg"
        >
          {buttonDisabled ? "No login" : "Login"}
        </button>
        <Link href="/signup" className="text-blue-500 hover:underline">
          Don't have an account? Signup here
        </Link>
      </div>
    </div>
  );
}
