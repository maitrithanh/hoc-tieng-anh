import Image from "next/image";
import Link from "next/link";

export default function Brand() {
  return (
    <Link className="logo" href="/">
      <Image src="/brand/lentrinh-logo-transparent.webp" alt="LênTrình" width={168} height={56} unoptimized />
    </Link>
  );
}
