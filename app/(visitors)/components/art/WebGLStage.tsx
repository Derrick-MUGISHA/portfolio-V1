'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { showcase } from '@/lib/showcase';
import { Stage, webglSupported } from '@/lib/webgl/stage';

/**
 * Mounts the three.js stage behind the page. Adds `has-webgl` to <html> while
 * running so CSS can hand images over to WebGL; without WebGL the DOM images
 * simply stay visible.
 */
export default function WebGLStage() {
  const container = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const navigate = useRef(router.push);
  navigate.current = router.push;

  useEffect(() => {
    if (!container.current || !webglSupported()) return;
    let stage: Stage | null = null;
    try {
      stage = new Stage(container.current, {
        wall: showcase.map(({ id, image, title }) => ({ id, image, title })),
        onNavigate: (id) => navigate.current(`/project/${id}`),
      });
      document.documentElement.classList.add('has-webgl');
    } catch {
      stage = null;
    }
    return () => {
      document.documentElement.classList.remove('has-webgl');
      stage?.dispose();
    };
  }, []);

  return <div ref={container} aria-hidden className="pointer-events-none fixed inset-0 z-0" />;
}
