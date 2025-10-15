


"use client";
import axios from "axios";
import Link from "next/link";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";

export default function UserProfile({ params }: any) {
  const router = useRouter();
  const [data, setData] = React.useState("nothing");
  const logout = async () => {
    try {
      await axios.get("/api/users/logout");
      toast.success("Logout successful");
      router.push("/login");
    } catch (error: any) {
      console.log(error.messaege);

      toast.error(error.messaege);
    }
  };

  const getUserDetails = async () => {
    const res = await axios.get("/api/users/me");
    console.log(res.data);
    setData(res.data.data._id);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-2xl font-bold mb-4">Profile Page</h1>
      <p className="text-gray-600 text-4xl ">
        This is the profile page.
        <span className="p-2 ml-2 rounded bg-amber-50">{params.id}</span>
      </p>
      <h2 className="p-1 rounded bg-green-500">
        {data === "nothing" ? (
          "Nothing"
        ) : (
          <Link href={`/profile/${data}`}>{data}</Link>
        )}
      </h2>
      <hr />
      <button
        onClick={logout}
        className="bg-blue-500 mt-4 hover:bg-blue-700 text-white front-bold "
      >
        Logout
      </button>

      <button
        onClick={logout}
        className="bg-green-800 mt-4 hover:bg-blue-700 text-white front-bold "
      >
        Get User Details
      </button>
    </div>
  );
}
