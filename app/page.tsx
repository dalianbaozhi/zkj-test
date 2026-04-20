"use client";

import { Button } from "@/components/ui/button";
import { Headphones } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  async function handleSubmit() {
    if (!name.trim()) return;
    setLoading(true);
    try {
      await fetch("/api/submit-name", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim() }),
      });
      setDone(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="w-full max-w-sm bg-white rounded-3xl shadow-lg p-8 text-center">
        <div className="flex justify-center mb-6">
          <Headphones className="w-16 h-16 text-blue-600" />
        </div>

        <h1 className="text-2xl font-bold mb-8 text-gray-900">
          viaim 耳机连接
        </h1>

        {done ? (
          <p className="text-green-600 font-medium">欢迎你，{name}！</p>
        ) : (
          <>
            <input
              type="text"
              placeholder="请输入你的名字"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full mb-4 px-4 py-2 border border-gray-300 rounded-[12px] text-sm outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
            />
            <Button
              className="w-full rounded-[12px]"
              onClick={handleSubmit}
              disabled={loading || !name.trim()}
            >
              {loading ? "提交中..." : "开始使用"}
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
