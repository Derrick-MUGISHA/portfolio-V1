'use client';

import TestimonialWall from '@/app/(visitors)/components/art/TestimonialWall';
import ChapterHeading from '@/app/(visitors)/components/art/ChapterHeading';

export default function TestimonialsSection() {
  return (
    <section className="relative py-24">
      <div className="container relative z-10 mx-auto px-4">
        <ChapterHeading
          index="06"
          eyebrow="Kind words"
          title="Testimonials"
          description="What clients and collaborators say about working together, hung on the wall next to the masters."
        />
      </div>
      <div className="relative z-10 mx-auto max-w-[1500px] px-3 md:px-8">
        <TestimonialWall />
      </div>
    </section>
  );
}
