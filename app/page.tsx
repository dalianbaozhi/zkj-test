import { Button } from "@/components/ui/button";
import { Headphones } from "lucide-react";

export default function Home() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="w-full max-w-sm bg-white rounded-3xl shadow-lg p-8 text-center">
        <div className="flex justify-center mb-6">
          <Headphones className="w-16 h-16 text-blue-600" />
        </div>
        
        <h1 className="text-2xl font-bold mb-8 text-gray-900">
          viaim 耳机连接
        </h1>
        
        <Button className="w-full rounded-[12px]">
          开始使用
        </Button>
      </div>
    </div>
  );
}