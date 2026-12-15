"use client";

import Image from "next/image";
import { useState } from "react";

const DEFAULT_AVATAR = "/avatars/owl.webp";

export default function AccountAvatar({ src }: { src?: string }) {
  const [failed, setFailed] = useState<string>();
  const image = src && failed !== src ? src : DEFAULT_AVATAR;

  return (
    <span className="profile-avatar" aria-hidden="true">
      <Image
        src={image}
        alt=""
        width={56}
        height={56}
        onError={image === DEFAULT_AVATAR ? undefined : () => setFailed(image)}
        unoptimized
      />
    </span>
  );
}
