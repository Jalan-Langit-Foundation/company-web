import * as React from "react";
import Image from "next/image";

/**
 * Indikator loading: logo diam di tengah, dikelilingi garis melingkar yang berputar.
 * Dipakai bersama oleh PageLoader (klik menu) dan app/loading.tsx (reload / navigasi).
 */
export function LogoLoader() {
  return (
    <div className="relative h-16 w-16 sm:h-20 sm:w-20">
      {/* Garis melingkar yang berputar di sekeliling logo */}
      <div
        className="absolute inset-0 rounded-full border-[3px] border-[#EAF5FB] border-t-[#3C95C8] animate-spin motion-reduce:animate-none"
        aria-hidden="true"
      />

      {/* Logo tetap diam di tengah */}
      <div className="absolute inset-[7px] flex items-center justify-center overflow-hidden rounded-full bg-[#3C95C8] p-2">
        <Image
          src="/images/brand/logo-bulat-putih.png"
          alt=""
          width={64}
          height={64}
          unoptimized
          priority
          className="h-full w-full object-contain scale-[1.2]"
        />
      </div>

      <span className="sr-only">Memuat...</span>
    </div>
  );
}