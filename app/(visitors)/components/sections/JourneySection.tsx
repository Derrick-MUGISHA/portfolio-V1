'use client';

import GitJourney from '@/app/(visitors)/components/art/GitJourney';
import ChapterHeading from '@/app/(visitors)/components/art/ChapterHeading';

export default function JourneySection() {
  return (
    <section className="relative py-24">
      <div className="container relative z-10 mx-auto px-4">
        <ChapterHeading
          index="04"
          eyebrow="Experience"
          title="The Journey"
          description="Read it like a git history: every role is a commit, side quests branch off and merge back into main."
        />
      </div>
      {/* full-bleed: the desktop version pins and scrolls sideways (no transformed wrapper — it would break the pin) */}
      <div className="relative z-10">
        <GitJourney />
      </div>
    </section>
  );
}
