import lordsImg from '../assets/images/cricket-bg/lords-cricket-ground.jpg';
import mcgImg from '../assets/images/cricket-bg/mcg-melbourne-stadium.jpg';
import edenFloodlightsImg from '../assets/images/cricket-bg/eden-gardens-floodlights.jpg';
import barsaparaNightImg from '../assets/images/cricket-bg/barsapara-night-match.jpg';
import dharamshalaImg from '../assets/images/cricket-bg/dharamshala-mountains.jpg';
import headingleyPitchImg from '../assets/images/cricket-bg/headingley-floodlight-pitch.jpg';
import pollockHusseyImg from '../assets/images/cricket-bg/pollock-to-hussey.jpg';
import cricketerBowledImg from '../assets/images/cricket-bg/cricketer-bowled-moment.jpg';
import viratKohliImg from '../assets/images/cricket-bg/virat-kohli-batting.jpg';
import sachinTendulkarImg from '../assets/images/cricket-bg/sachin-tendulkar-adelaide.jpg';
import msDhoniImg from '../assets/images/cricket-bg/ms-dhoni-adelaide.jpg';

export interface CricketBackdropItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: 'Cricket Landscape' | 'Floodlit Arena' | 'Iconic Moment';
  objectPositionClass: string;
}

export const CRICKET_BG_POOL: CricketBackdropItem[] = [
  {
    id: 'lords-london',
    src: lordsImg,
    alt: "Lord's Cricket Ground pavilion and lush green outfield in London",
    title: "Lord's Cricket Ground, London",
    category: 'Cricket Landscape',
    objectPositionClass: 'object-center',
  },
  {
    id: 'mcg-melbourne',
    src: mcgImg,
    alt: 'Melbourne Cricket Ground packed stadium during international match',
    title: 'Melbourne Cricket Ground (MCG)',
    category: 'Cricket Landscape',
    objectPositionClass: 'object-center',
  },
  {
    id: 'eden-gardens-lights',
    src: edenFloodlightsImg,
    alt: 'Eden Gardens cricket stadium illuminated under night floodlights in Kolkata',
    title: 'Eden Gardens Under Floodlights',
    category: 'Floodlit Arena',
    objectPositionClass: 'object-center',
  },
  {
    id: 'barsapara-night',
    src: barsaparaNightImg,
    alt: 'Barsapara Cricket Stadium hosting an international match under lights',
    title: 'Barsapara Floodlit Match',
    category: 'Floodlit Arena',
    objectPositionClass: 'object-center',
  },
  {
    id: 'dharamshala-hpca',
    src: dharamshalaImg,
    alt: 'HPCA Cricket Stadium in Dharamshala framed by Himalayan snow peaks',
    title: 'HPCA Stadium, Dharamshala',
    category: 'Cricket Landscape',
    objectPositionClass: 'object-center',
  },
  {
    id: 'headingley-floodlights',
    src: headingleyPitchImg,
    alt: 'Floodlights shining over the Headingley cricket pitch',
    title: 'Headingley Stadium Pitch',
    category: 'Floodlit Arena',
    objectPositionClass: 'object-center',
  },
  {
    id: 'pollock-to-hussey',
    src: pollockHusseyImg,
    alt: 'Classic bowling vs batting duel between Shaun Pollock and Michael Hussey',
    title: 'Pollock vs Hussey Test Duel',
    category: 'Iconic Moment',
    objectPositionClass: 'object-[center_30%]',
  },
  {
    id: 'cricketer-bowled-out',
    src: cricketerBowledImg,
    alt: 'Dramatic bowled out moment with cricket stumps disturbed mid-match',
    title: 'Clean Bowled Match Moment',
    category: 'Iconic Moment',
    objectPositionClass: 'object-[center_30%]',
  },
  {
    id: 'virat-kohli-batting',
    src: viratKohliImg,
    alt: 'Virat Kohli batting in international match action',
    title: 'Virat Kohli at the Crease',
    category: 'Iconic Moment',
    objectPositionClass: 'object-[center_20%]',
  },
  {
    id: 'sachin-tendulkar-adelaide',
    src: sachinTendulkarImg,
    alt: 'Sachin Tendulkar in classic Test batting stance at Adelaide Oval',
    title: 'Sachin Tendulkar, Adelaide Oval',
    category: 'Iconic Moment',
    objectPositionClass: 'object-[center_20%]',
  },
  {
    id: 'ms-dhoni-adelaide',
    src: msDhoniImg,
    alt: 'MS Dhoni in action during international cricket at Adelaide Oval',
    title: 'MS Dhoni, Adelaide Oval',
    category: 'Iconic Moment',
    objectPositionClass: 'object-[center_20%]',
  },
];

/**
 * Picks a random cricket backdrop index strictly different from `excludeIndex`
 * so every tab switch transitions to a fresh cricket image.
 */
export function pickRandomCricketBgIndex(excludeIndex: number): number {
  if (CRICKET_BG_POOL.length <= 1) return 0;
  let next = Math.floor(Math.random() * CRICKET_BG_POOL.length);
  while (next === excludeIndex) {
    next = Math.floor(Math.random() * CRICKET_BG_POOL.length);
  }
  return next;
}
