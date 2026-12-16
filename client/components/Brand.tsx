import Image from "next/image";
import Link from "next/link";
import { rise } from "@/lib/motion";
import { MotionLink } from "./motion";

const logo = <Image src="/brand/lentrinh-logo-transparent.webp" alt="LênTrình" width={168} height={56} loading="eager" unoptimized />;

export default function Brand({ href = "/", entrance = false }: { href?: string; entrance?: boolean }) {
  return entrance
    ? <MotionLink className="logo" href={href} {...rise(0.38)}>{logo}</MotionLink>
    : <Link className="logo" href={href}>{logo}</Link>;
}
