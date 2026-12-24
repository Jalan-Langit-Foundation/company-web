import { LogoLoader } from "@/components/ui/logo-loader";

export default function Loading() {
  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-white"
      aria-label="Memuat halaman..."
      role="status"
    >
      <LogoLoader />
    </div>
  );
}