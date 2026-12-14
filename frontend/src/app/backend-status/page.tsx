"use client";
import { useState } from "react";
export default function BackendStatus() {
 const [status,setStatus] = useState("Not checked");
 async function check() {
  setStatus("Checking...");
  try {
   const response = await fetch("http://localhost:8080/api/v1/health", {cache:"no-store", signal:AbortSignal.timeout(5000)});
   if (!response.ok) throw new Error(`HTTP ${response.status}`);
   const data = await response.json();
   setStatus(data.status === "UP" ? "Connected to CreatorHub backend" : "Unexpected response");
  } catch { setStatus("Connection failed. Check backend and CORS configuration."); }
 }
 return <main className="min-h-screen bg-[#080E1C] p-8 text-white"><h1 className="text-3xl font-bold">Backend connectivity</h1><button onClick={check} className="mt-6 rounded bg-teal-400 px-5 py-3 text-slate-950">Check connection</button><p role="status" className="mt-4">{status}</p></main>;
}
