import type { Article } from "./types";
import lakshadweepScubaDivingGuideBestTimePermitsMarineLife from "./lakshadweep-scuba-diving-guide-best-time-permits-marine-life";
import essentialScubaDivingEquipmentGuide from "./essential-scuba-diving-equipment-guide";
import benefitsOfScubaDivingCertificationLakshadweep from "./benefits-of-scuba-diving-certification-lakshadweep";
import protectingMarineLifeCoralReefsLakshadweepScubaDiving from "./protecting-marine-life-coral-reefs-lakshadweep-scuba-diving";
import completeGuideOpenWaterScubaDivingCourse from "./complete-guide-open-water-scuba-diving-course";
import lifeAfterOpenWaterScubaDivingGuide from "./life-after-open-water-scuba-diving-guide";
import beginnersGuideScubaDivingLakshadweep from "./beginners-guide-scuba-diving-lakshadweep";
import firstProfessionalScubaDivingCouple from "./first-professional-scuba-diving-couple";
import firstFemalePadiScubaDivingInstructorLakshadweep from "./first-female-padi-scuba-diving-instructor-lakshadweep";
import topScubaDivingCenterLakshadweep from "./top-scuba-diving-center-lakshadweep";
import lakshadweepScubaDiving from "./lakshadweep-scuba-diving";
import lakseaAdventure from "./laksea-adventure";
import bestDiveSitesAgattiBangaram from "./best-dive-sites-agatti-bangaram";
import lakshadweepTravelTips from "./lakshadweep-travel-tips";

export type { Article, Block, Inline, Rich } from "./types";

/** All articles, in the order the legacy blog index listed them. */
export const articles: Article[] = [
  lakshadweepScubaDivingGuideBestTimePermitsMarineLife,
  essentialScubaDivingEquipmentGuide,
  benefitsOfScubaDivingCertificationLakshadweep,
  protectingMarineLifeCoralReefsLakshadweepScubaDiving,
  completeGuideOpenWaterScubaDivingCourse,
  lifeAfterOpenWaterScubaDivingGuide,
  beginnersGuideScubaDivingLakshadweep,
  firstProfessionalScubaDivingCouple,
  firstFemalePadiScubaDivingInstructorLakshadweep,
  topScubaDivingCenterLakshadweep,
  lakshadweepScubaDiving,
  lakseaAdventure,
  bestDiveSitesAgattiBangaram,
  lakshadweepTravelTips,
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

/** Related articles: the legacy page's own picks, topped up from the same category, then the rest. */
export function getRelated(article: Article, count = 3): Article[] {
  const picked: Article[] = [];
  const add = (a: Article | undefined) => {
    if (a && a.slug !== article.slug && !picked.includes(a) && picked.length < count) picked.push(a);
  };
  article.related.forEach((s) => add(getArticle(s)));
  articles.filter((a) => a.category === article.category).forEach(add);
  articles.forEach(add);
  return picked;
}

/** Category names in first-seen order, for the blog filter. */
export const categories: string[] = [...new Set(articles.map((a) => a.category))];
