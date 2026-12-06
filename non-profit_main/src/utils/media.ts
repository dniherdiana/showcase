import canopyImg from "../assets/images/canopy-watershed.jpg";
import cleanWaterImg from "../assets/images/clean-water-spring.jpg";
import coastalMangroveImg from "../assets/images/coastal-mangrove.jpg";
import eldersCouncilImg from "../assets/images/community-elders-council.jpg";
import erodedSlopeImg from "../assets/images/eroded-slope.jpg";
import heroReforestationImg from "../assets/images/hero-reforestation.jpg";
import homeRidgeNurseryImg from "../assets/images/home-ridge-nursery.jpg";
import leaderSuartaImg from "../assets/images/leader-made-suarta.jpg";
import leaderMayaImg from "../assets/images/leader-maya-lin.jpg";
import leaderRinaImg from "../assets/images/leader-rina-kusumastuti.jpg";
import milestoneCanopyImg from "../assets/images/milestone-2026-canopy.jpg";
import milestoneFoundingImg from "../assets/images/milestone-2012-founding.jpg";
import milestoneVillagesImg from "../assets/images/milestone-2016-villages.jpg";
import programSolarDeskImg from "../assets/images/program-solar-desk.jpg";
import regenerativeFarmingImg from "../assets/images/regenerative-farming.jpg";
import solarSchoolImg from "../assets/images/solar-school-hub.jpg";
import storyBambooImg from "../assets/images/story-bamboo-agroforestry.jpg";

export const mediaLibrary = {
  hero: heroReforestationImg,
  ridgeNursery: homeRidgeNurseryImg,
  solar: solarSchoolImg,
  farming: regenerativeFarmingImg,
  elders: eldersCouncilImg,
  mangrove: coastalMangroveImg,
  water: cleanWaterImg,
  canopy: canopyImg,
  eroded: erodedSlopeImg,
  milestoneFounding: milestoneFoundingImg,
  milestoneVillages: milestoneVillagesImg,
  milestoneCanopy: milestoneCanopyImg,
  solarDesk: programSolarDeskImg,
  bambooStory: storyBambooImg,
  leaderMaya: leaderMayaImg,
  leaderSuarta: leaderSuartaImg,
  leaderRina: leaderRinaImg,
} as const;

export type MediaKey = keyof typeof mediaLibrary;
