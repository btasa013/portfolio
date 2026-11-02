"use client";

import ProjectPage, { ProjectSectionProps } from '@/components/ProjectPage';
import CodeBlock from '@/components/CodeBlock';
import ContentPicture from '@/components/ContentPicture';
import { TITLE, SLUG, TEAM, DESCRIPTION, asset } from '../../data';
import { useRef } from 'react';
import Image from 'next/image';

import ProjectBanner from '@/assets/3d-pixelart-game/banner.png';

import ShowcaseImage0 from '@/assets/3d-pixelart-game/preview.png';
import ShowcaseImage1 from '@/assets/3d-pixelart-game/preview.png';
import ShowcaseImage2 from '@/assets/3d-pixelart-game/preview.png';
import ShowcaseImage3 from '@/assets/3d-pixelart-game/preview.png';

const s = <div className="*:my-8">
  <div className="max-w-2/3">

  </div>
</div>;

const ENEMY_AI = <div className="*:my-8">
  <div className="max-w-2/3">
    When developing the enemies for the game, I didn't really know what I wanted to do. At first, I thought it'd create procedural enemies similar to Rain World, with 'emotions' that control their behaviour. As I kept developing the game,
    I realized that approach wasn't really necessary, and I pivoted to other AI systems. Then I looked at GOAP (Goal Oriented Action Planning)
  </div>
  <div className="max-w-2/3">
    In the end, I stopped trying to over-engineer an AI system that would be fully dynamic and went with simpler AIs made with just code. The AIs did utilize some things from the previous systems,
    such as using a separate perception script that handles player detection with ranges and fields of view.
  </div>
</div>;

const PIXEL_GRAPHICS = <div className="*:my-8">
  <div className="max-w-2/3">
    A major issue that I've had to deal with for the whole development time was how to make the pixelated graphics look good. Since the game is in 3D and uses a rotated camera similar to an isometric projection,
    the units in the world cannot be turned into pixels cleanly. For some objects, especially small or detailed ones, the chosen pixel color may change even with small movements. This introduces pixel sliding and jittering,
    where pixels move and change 'on their own' causing the pixels to become hard to look at.
  </div>
  <div className="max-w-2/3">
    One solution that I applied was to add sub-pixel movement to the camera. The way it works is to render the game to a render texture which is displayed on a canvas in Unity. Then a cinemachine extension is added that snaps
    the camera to the pixel resolution and stores the remainder as an offset that is added to UI image that displays the render texture. This makes the game locked to the pixel space minimizing jittering while still looking smooth
    when the camera moves.
  </div>
  <div className="max-w-2/3">
    I also added another cinemachine extension that stops the camera from moving small distances. When the player is still, the camera still moves slightly which shifts the pixels. By stopping the movement, the pixels don't change
    when the camera is mostly still.
  </div>
</div>;

export default function Project() {

  const sections: ProjectSectionProps[] = [
    {
      title: "Functions",
      ref: useRef(null),
      navButton: { title: "Functions" },
      content: [
      ],
    },
    {
      title: "Problems",
      ref: useRef(null),
      navButton: { title: "Problems" },
      content: [
        PIXEL_GRAPHICS
      ]
    },
    {
      title: "Screenshots",
      ref: useRef(null),
      navButton: { title: "Screenshots" },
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
      title: "Showcase Video",
      ref: useRef(null),
      navButton: { title: "Gameplay" },
      content: <div>
        <div className="max-w-2/3">
          There currently isn't much in terms of gameplay but below is a showcase of the project.
        </div>
        {/* Second iframe is needed so the video isn't blocked on Firefox for some reason */}
        <iframe hidden></iframe>
        {/*
          <iframe className="aspect-video max-w-[800px]" src="https://www.youtube.com/embed/kStJTdOw_M8" title="Ground Level Gameplay" allowFullScreen></iframe>
        */}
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
      isMainPage={false}
    >
    </ProjectPage>
  );
}