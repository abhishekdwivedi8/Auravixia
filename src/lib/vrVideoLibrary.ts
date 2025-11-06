// VR 360° Video Library for Phobia Therapy
// These are placeholder URLs - replace with actual 360° video URLs

export interface VRVideo {
  id: string;
  phobiaType: string;
  level: number;
  title: string;
  description: string;
  videoUrl: string;
  duration: number; // in seconds
  intensity: 'low' | 'medium' | 'high' | 'extreme';
}

export const vrVideoLibrary: VRVideo[] = [
  // Heights (Acrophobia) - Systematic Desensitization Therapy
  {
    id: 'heights-level-1',
    phobiaType: 'heights',
    level: 1,
    title: 'Level 1: Introduction',
    description: 'Understanding height phobia and therapy introduction',
    videoUrl: 'https://www.youtube.com/embed/zWimvCEKN_8?autoplay=1&rel=0',
    duration: 240,
    intensity: 'low'
  },
  {
    id: 'heights-level-2',
    phobiaType: 'heights',
    level: 2,
    title: 'Level 2: Exposure with Words',
    description: 'Verbal exposure to height-related terminology and concepts',
    videoUrl: 'https://www.youtube.com/embed/1u8mxP_s3Y0?autoplay=1&rel=0',
    duration: 240,
    intensity: 'low'
  },
  {
    id: 'heights-level-3',
    phobiaType: 'heights',
    level: 3,
    title: 'Level 3: Cartoon Image',
    description: 'Viewing friendly, non-threatening cartoon height images',
    videoUrl: 'https://www.youtube.com/embed/X3G1-z78xxE?autoplay=1&rel=0',
    duration: 240,
    intensity: 'low'
  },
  {
    id: 'heights-level-4',
    phobiaType: 'heights',
    level: 4,
    title: 'Level 4: Real Looking Picture',
    description: 'Gradual exposure to realistic height photographs',
    videoUrl: 'https://www.youtube.com/embed/jvXFzBrYlMg?autoplay=1&rel=0',
    duration: 240,
    intensity: 'medium'
  },
  {
    id: 'heights-level-5',
    phobiaType: 'heights',
    level: 5,
    title: 'Level 5: Sound Scrapes',
    description: 'Audio exposure to height-related sounds and environments',
    videoUrl: 'https://www.youtube.com/embed/spAoMVaDSTI?autoplay=1&rel=0',
    duration: 240,
    intensity: 'medium'
  },
  {
    id: 'heights-level-6',
    phobiaType: 'heights',
    level: 6,
    title: 'Level 6: Virtual Session',
    description: 'Interactive virtual height experience with guided support',
    videoUrl: 'https://www.youtube.com/embed/GM43uHE-anw?autoplay=1&rel=0',
    duration: 240,
    intensity: 'high'
  },
  {
    id: 'heights-level-7',
    phobiaType: 'heights',
    level: 7,
    title: 'Level 7: Final VR Challenge',
    description: 'Immersive VR experience with challenging height scenarios',
    videoUrl: 'https://www.youtube.com/embed/kvSCvqr6o4Q?autoplay=1&rel=0',
    duration: 240,
    intensity: 'extreme'
  },

  // Flying (Aviophobia)
  {
    id: 'flying-1',
    phobiaType: 'flying',
    level: 1,
    title: 'Airport Terminal',
    description: 'Walking through an airport terminal',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4', // Placeholder
    duration: 300,
    intensity: 'low'
  },
  {
    id: 'flying-2',
    phobiaType: 'flying',
    level: 2,
    title: 'Boarding Aircraft',
    description: 'Boarding and sitting in an airplane',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4', // Placeholder
    duration: 300,
    intensity: 'medium'
  },
  {
    id: 'flying-3',
    phobiaType: 'flying',
    level: 3,
    title: 'Takeoff Experience',
    description: 'Experiencing airplane takeoff',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4', // Placeholder
    duration: 300,
    intensity: 'high'
  },
  {
    id: 'flying-4',
    phobiaType: 'flying',
    level: 4,
    title: 'Turbulent Flight',
    description: 'Flying through mild turbulence',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4', // Placeholder
    duration: 300,
    intensity: 'extreme'
  },

  // Spiders (Arachnophobia) - Systematic Desensitization Therapy
  {
    id: 'spiders-level-1',
    phobiaType: 'spiders',
    level: 1,
    title: 'Level 1: Introduction',
    description: 'Understanding spider phobia and therapy introduction',
    videoUrl: 'https://www.youtube.com/embed/Aw2ZDCfw3Ng?autoplay=1&rel=0',
    duration: 240,
    intensity: 'low'
  },
  {
    id: 'spiders-level-2',
    phobiaType: 'spiders',
    level: 2,
    title: 'Level 2: Exposure with Words',
    description: 'Verbal exposure to spider-related terminology and concepts',
    videoUrl: 'https://www.youtube.com/embed/Ai61n3RHkBA?autoplay=1&rel=0',
    duration: 240,
    intensity: 'low'
  },
  {
    id: 'spiders-level-3',
    phobiaType: 'spiders',
    level: 3,
    title: 'Level 3: Cartoon Image Exposure',
    description: 'Viewing friendly, non-threatening cartoon spider images',
    videoUrl: 'https://www.youtube.com/embed/2KHUBT30yOA?autoplay=1&rel=0',
    duration: 240,
    intensity: 'low'
  },
  {
    id: 'spiders-level-4',
    phobiaType: 'spiders',
    level: 4,
    title: 'Level 4: Realistic Image Exposure',
    description: 'Gradual exposure to realistic spider photographs',
    videoUrl: 'https://www.youtube.com/embed/nseGQ9yyKxY?autoplay=1&rel=0',
    duration: 240,
    intensity: 'medium'
  },
  {
    id: 'spiders-level-5',
    phobiaType: 'spiders',
    level: 5,
    title: 'Level 5: Guided Imaginary Exposure',
    description: 'Guided visualization and imagination exercises with spiders',
    videoUrl: 'https://www.youtube.com/embed/jzdepPMHxbY?autoplay=1&rel=0',
    duration: 240,
    intensity: 'medium'
  },
  {
    id: 'spiders-level-6',
    phobiaType: 'spiders',
    level: 6,
    title: 'Level 6: Animated Video Exposure',
    description: 'Watching animated spider videos with movement',
    videoUrl: 'https://www.youtube.com/embed/qAS4EhZzMOU?autoplay=1&rel=0',
    duration: 240,
    intensity: 'high'
  },
  {
    id: 'spiders-level-7',
    phobiaType: 'spiders',
    level: 7,
    title: 'Level 7: Realistic Video Exposure',
    description: 'Viewing real spider videos in natural environments',
    videoUrl: 'https://www.youtube.com/embed/oav1dua8_38?autoplay=1&rel=0',
    duration: 240,
    intensity: 'high'
  },
  {
    id: 'spiders-level-8',
    phobiaType: 'spiders',
    level: 8,
    title: 'Level 8: Final VR Exposure',
    description: 'Immersive VR experience with interactive spider scenarios',
    videoUrl: 'https://www.youtube.com/embed/U14g-K81oto?autoplay=1&rel=0',
    duration: 240,
    intensity: 'extreme'
  },

  // Public Speaking (Glossophobia)
  {
    id: 'public_speaking-1',
    phobiaType: 'public_speaking',
    level: 1,
    title: 'Small Group Meeting',
    description: 'Speaking to 5 people in a casual setting',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WhatCarCanYouGetForAGrand.mp4', // Placeholder
    duration: 300,
    intensity: 'low'
  },
  {
    id: 'public_speaking-2',
    phobiaType: 'public_speaking',
    level: 2,
    title: 'Conference Room',
    description: 'Presenting to 20 people in a meeting room',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4', // Placeholder
    duration: 300,
    intensity: 'medium'
  },
  {
    id: 'public_speaking-3',
    phobiaType: 'public_speaking',
    level: 3,
    title: 'Auditorium Speech',
    description: 'Speaking to 100+ people in an auditorium',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4', // Placeholder
    duration: 300,
    intensity: 'high'
  },
  {
    id: 'public_speaking-4',
    phobiaType: 'public_speaking',
    level: 4,
    title: 'Large Stage Presentation',
    description: 'Presenting on a large stage to hundreds',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4', // Placeholder
    duration: 300,
    intensity: 'extreme'
  },

  // Enclosed Spaces (Claustrophobia)
  {
    id: 'enclosed_spaces-1',
    phobiaType: 'enclosed_spaces',
    level: 1,
    title: 'Small Room',
    description: 'Being in a small but comfortable room',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4', // Placeholder
    duration: 300,
    intensity: 'low'
  },
  {
    id: 'enclosed_spaces-2',
    phobiaType: 'enclosed_spaces',
    level: 2,
    title: 'Elevator Ride',
    description: 'Riding in an elevator',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4', // Placeholder
    duration: 300,
    intensity: 'medium'
  },
  {
    id: 'enclosed_spaces-3',
    phobiaType: 'enclosed_spaces',
    level: 3,
    title: 'Narrow Corridor',
    description: 'Walking through a narrow hallway',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4', // Placeholder
    duration: 300,
    intensity: 'high'
  },
  {
    id: 'enclosed_spaces-4',
    phobiaType: 'enclosed_spaces',
    level: 4,
    title: 'Tight Space',
    description: 'Being in a very confined space',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4', // Placeholder
    duration: 300,
    intensity: 'extreme'
  },
];

export function getVideoForPhobia(phobiaType: string, level: number): VRVideo | undefined {
  return vrVideoLibrary.find(
    video => video.phobiaType === phobiaType && video.level === level
  );
}

export function getVideosForPhobia(phobiaType: string): VRVideo[] {
  return vrVideoLibrary.filter(video => video.phobiaType === phobiaType);
}

export function getAllPhobiaTypes(): string[] {
  return Array.from(new Set(vrVideoLibrary.map(video => video.phobiaType)));
}
