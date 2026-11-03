"use client";

import ProjectPage, { ProjectSectionProps } from '@/components/ProjectPage';
import { TITLE, SLUG, TEAM, DESCRIPTION } from './data';
import { getPath } from "@/scripts/path";
import { useRef } from 'react';
import Image from 'next/image';

import ProjectBanner from '@/assets/ground-level/banner.png';

import ShowcaseImage0 from '@/assets/ground-level/image_001.png';
import ShowcaseImage1 from '@/assets/ground-level/image_002.png';
import ShowcaseImage2 from '@/assets/ground-level/image_003.png';
import ShowcaseImage3 from '@/assets/ground-level/image_004.png';

export default function Project() {

  const sections: ProjectSectionProps[] = [
    {
      title: "Reports",
      navButton: { title: "Reports" },
      ref: useRef(null),
      content: <div className="flex flex-col gap-4">
        <a className="bg-bg-secondary w-32 text-center p-2 rounded-2xl will-change-transform motion-safe:hover:scale-105 hover:brightness-125 transition-all duration-200" href={getPath(`projects/${SLUG}/reports/end`)}>End Report</a>
        <a className="bg-bg-secondary w-32 text-center p-2 rounded-2xl will-change-transform motion-safe:hover:scale-105 hover:brightness-125 transition-all duration-200" href={getPath(`projects/${SLUG}/reports/1`)}>Report 1</a>
      </div>
    },
    {
      title: "Screenshots",
      navButton: { title: "Screenshots" },
      ref: useRef(null),
      content: <div className="
          grid grid-cols-2 grid-rows-2 gap-2 md:gap-4 *:shadow-bg-black *:shadow-md w-fit
      ">
        <Image alt="" src={ShowcaseImage0}/>
        <Image alt="" src={ShowcaseImage1}/>
        <Image alt="" src={ShowcaseImage2}/>
        <Image alt="" src={ShowcaseImage3}/>
        <p></p>
      </div>
    },
    {
      title: "Gameplay Video",
      navButton: { title: "Gameplay" },
      ref: useRef(null),
      content: <div>
        {/* Second iframe is needed so the video isn't blocked on Firefox for some reason */}
        <iframe hidden></iframe>
        <iframe className="aspect-video max-w-[800px]" src="https://www.youtube.com/embed/kStJTdOw_M8" title="Ground Level Gameplay" allowFullScreen></iframe>
      </div>
    }
  ];

  return (
    <ProjectPage
      title={TITLE}
      slug={SLUG}
      team={TEAM}
      description={DESCRIPTION}
      banner={ProjectBanner}
      sections={sections}
      isMainPage={true}
    >
    </ProjectPage>
  );
}