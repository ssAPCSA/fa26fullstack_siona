"use client";

import { useState } from "react";

export default function AuthStatus() {
const [status, setStatus] = useState(null);
  const checkStatus = async () => {
    try {
      const response = await fetch("/api/auth/user");
      const result = await response.json();

      if (result.data?.user) {
        setStatus(`Logged in as: ${result.data.user.email}`);
      } else {
        setStatus("Not Logged In");
      }
    } catch (error) {
      setStatus("Not Logged In");
    }
  };

  return (
    <div>
      <button onClick={checkStatus}>Check Auth Status</button>
      <p>{status === null ? "Click button to check" : status}</p>
    </div>
  );
}