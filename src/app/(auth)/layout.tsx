import { GraduationCap } from "lucide-react";
import Link from "next/link";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 py-12 px-4">
      <Link href="/" className="mb-8 flex items-center gap-2">
        <GraduationCap className="h-8 w-8 text-blue-600" />
        <span className="text-2xl font-bold text-gray-900">SAT Prep</span>
      </Link>
      {children}
    </div>
  );
}
