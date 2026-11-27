'use client';

import { useEffect, useState } from 'react';

export default function Fireflies() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <>
      {Array.from({ length: 20 }).map((_, i) => (
        <div key={i} className="firefly" />
      ))}
    </>
  );
}
