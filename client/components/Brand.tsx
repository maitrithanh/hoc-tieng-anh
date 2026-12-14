import Image from "next/image";
import Link from "next/link";

export default function Brand() {
  return (
    <Link className="logo" href="/">
      <Image src="/icon.svg" alt="" width={38} height={38} unoptimized />
      <span>Lên<b>Trình</b></span>
    </Link>
  );
}
