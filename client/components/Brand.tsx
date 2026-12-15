import Image from "next/image";
import Link from "next/link";

export default function Brand({ href = "/" }: { href?: string }) {
  return (
    <Link className="logo" href={href}>
      <Image src="/brand/lentrinh-logo-transparent.webp" alt="LênTrình" width={168} height={56} unoptimized />
    </Link>
  );
}
