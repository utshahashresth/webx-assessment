"use client";

import { useEffect, useState } from "react";

// The address XOR-encoded (first byte is the key), the same scheme as Cloudflare's email
// protection on the original. The plain address never appears in the served HTML.
const ENCODED = "debdb1b0aabfbdaa9eb5b7acbfb0aaf0bdb1b3";

function decode(hex: string) {
  const key = parseInt(hex.slice(0, 2), 16);
  let address = "";
  for (let i = 2; i < hex.length; i += 2) address += String.fromCharCode(parseInt(hex.slice(i, i + 2), 16) ^ key);
  return address;
}

/** Shows "[email protected]" in the HTML, then the real, clickable address once the page runs. */
export default function ProtectedEmail() {
  const [address, setAddress] = useState<string | null>(null);

  useEffect(() => setAddress(decode(ENCODED)), []);

  if (!address) return <>[email&#160;protected]</>;
  return <a href={`mailto:${address}`}>{address}</a>;
}
