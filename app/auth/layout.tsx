import Image from 'next/image';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen overflow-hidden">
      {/* Left side - Fixed Image */}
      <div className="hidden lg:flex lg:w-1/2 relative">
        <Image
          src="/A happy dog being held by its owner..png"
          alt="Person holding a golden retriever"
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Right side - Scrollable Content */}
      <div className="w-full lg:w-1/2 overflow-y-auto">
        {children}
      </div>
    </div>
  );
}
