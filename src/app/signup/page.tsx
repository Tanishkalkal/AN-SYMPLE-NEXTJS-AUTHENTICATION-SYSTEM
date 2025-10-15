"use client";
import Link from "next/link";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { toast } from "react-hot-toast";

export default function SignupPage() {
  const router = useRouter();
  const [user, setUser] = React.useState({
    email: "",
    password: "",
    username: "",
  });
  const [buttonDisabled, setButtonDisabled] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  const onSignup = async () => {
    try {
      setLoading(true);
      const response = await axios.post("/api/users/signup", user);
      console.log("Signup success", response.data);
      router.push("/login");
    } catch (error: any) {
      console.log("Signup failed", error.message);

      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (
      user.email.length > 0 &&
      user.password.length > 0 &&
      user.username.length > 0
    ) {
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
        {loading ? "Processing" : "Signup"}
      </h1>

      <hr />
      <div className="flex flex-col ">
        <label htmlFor="username">Username:</label>
        <input
          className="border bg-amber-50 text-gray-900 p-2 rounded-lg mb-4 focus:outline-none focus:border-gray-600"
          type="text"
          id="username"
          value={user.username}
          onChange={(e) => setUser({ ...user, username: e.target.value })}
          placeholder="username"
        />
        <label htmlFor="email">Email:</label>
        <input
          className="border bg-amber-50 text-gray-900 p-2 rounded-lg mb-4 focus:outline-none focus:border-gray-600"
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
          onClick={onSignup}
          className=" border border-gray-300
          mb-4 focus:outline-none
          bg-blue-500
         focus:border-gray-600
         hover:bg-blue-700
         p-2 rounded-lg"
        >
          {buttonDisabled ? "No signup " : "Signup"}
        </button>
        <Link href="/login" className="text-blue-500 hover:underline">
          Already have an account? Login here
        </Link>
      </div>
    </div>
  );
}
