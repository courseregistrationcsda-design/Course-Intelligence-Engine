import type { CourseFactsJson } from "@/lib/domain/documents";
import {
  retrieveKnowledgeForAI,
  type KnowledgeItem,
} from "@/lib/domain/knowledge";

export type SpecialistRole =
  | "Educational Product Strategist"
  | "Audience and Market Strategist"
  | "Positioning Strategist"
  | "Creative Director"
  | "Funnel and Copy Strategist"
  | "SEO Strategist"
  | "Compliance and Quality Reviewer";

export interface SpecialistOutput<T> {
  role: SpecialistRole;
  classification: "RECOMMENDATION";
  disclaimer: string;
  generatedAt: string;
  data: T;
}

export interface StrategyBundle {
  product_interpretation: SpecialistOutput<{
    whatLearnersWillLearn: string[];
    whatTheyWillCreate: string[];
    practicalSkills: string[];
    transformation: string;
    differentiation: string;
  }>;
  audience_strategy: SpecialistOutput<{
    segments: Array<{
      profile: string;
      skillLevel: string;
      motivation: string;
      needs: string;
      painPoints: string;
      objections: string;
      desiredOutcomes: string;
      relevantMessaging: string;
    }>;
  }>;
  creative_direction: SpecialistOutput<{
    creativeConcept: string;
    visualNarrative: string;
    artDirection: string;
    artStyle: string;
    colorDirection: string;
    typographyDirection: string;
    composition: string;
    heroImageConcept: string;
    supportingVisuals: string[];
    imageGenerationPrompts: string[];
  }>;
  campaign_strategy: SpecialistOutput<{
    positioning: {
      primary: string;
      supporting: string;
      uniqueValueProposition: string;
      competitiveDifferentiation: string;
      campaignPromise: string;
      proofPoints: string[];
      claimsToVerify: string[];
    };
    funnel: {
      awareness: string;
      consideration: string;
      conversion: string;
      ctaRecommendations: string[];
      objectionHandling: string[];
      leadCapture: string;
    };
    threeScroll: {
      scroll1Attraction: { hook: string; valueProp: string; cta: string };
      scroll2Consideration: { outcomes: string[]; curriculumHighlights: string[]; visualNotes: string };
      scroll3Conversion: { scheduleNote: string; pricingNote: string; cta: string };
    };
  }>;
  seo_strategy: SpecialistOutput<{
    searchIntent: string;
    primaryKeyword: string;
    relatedKeywords: string[];
    seoTitle: string;
    metaDescription: string;
    h1: string;
    h2List: string[];
    imageAltText: string[];
    openGraphNote: string;
    localSeoNote: string;
    intentDistinction: string;
  }>;
  complianceReview: {
    role: "Compliance and Quality Reviewer";
    appliedOfficialPolicyCount: number;
    unverifiedFlags: string[];
  };
}

const DISCLAIMER =
  "AI-generated RECOMMENDATION — not verified market research or actual performance data. Requires Campaign Director review.";

/**
 * Orchestrates the 7 specialist roles using verified course_facts.json
 * and authority-filtered CSDA Knowledge Base items.
 */
export function runStrategyOrchestrator(
  courseFacts: CourseFactsJson,
  knowledgeItems: KnowledgeItem[],
  campaignId?: string
): StrategyBundle {
  const now = new Date().toISOString();
  const kb = retrieveKnowledgeForAI(knowledgeItems, { campaignId });
  const courseName = courseFacts.courseIdentity || "CSDA Course";

  return {
    product_interpretation: {
      role: "Educational Product Strategist",
      classification: "RECOMMENDATION",
      disclaimer: DISCLAIMER,
      generatedAt: now,
      data: {
        whatLearnersWillLearn: courseFacts.learningOutcomes.length
          ? courseFacts.learningOutcomes
          : ["Pending verified learning outcomes from course syllabus."],
        whatTheyWillCreate: courseFacts.expectedLearnerOutputs.length
          ? courseFacts.expectedLearnerOutputs
          : ["Portfolio deliverable brief awaiting document verification."],
        practicalSkills: courseFacts.competencies.length
          ? courseFacts.competencies
          : ["Pending competency extraction."],
        transformation:
          "Guide learners from foundational curiosity to structured studio practice (recommendation pending syllabus confirmation).",
        differentiation:
          "Structured guided training grounded in documented course modules rather than ad-hoc tutorials.",
      },
    },
    audience_strategy: {
      role: "Audience and Market Strategist",
      classification: "RECOMMENDATION",
      disclaimer: DISCLAIMER,
      generatedAt: now,
      data: {
        segments: [
          {
            profile: "Aspiring Digital Creatives (Hypothesis)",
            skillLevel: "Beginner to early intermediate",
            motivation: "Build structured foundational skills with guided feedback.",
            needs: "Clear curriculum roadmap and practical studio outputs.",
            painPoints: "Overwhelmed by fragmented free tutorials.",
            objections: "Time commitment and schedule clarity.",
            desiredOutcomes: "Confidence producing cohesive creative work.",
            relevantMessaging: "Lead with curriculum clarity and hands-on studio outcomes.",
          },
        ],
      },
    },
    creative_direction: {
      role: "Creative Director",
      classification: "RECOMMENDATION",
      disclaimer: DISCLAIMER,
      generatedAt: now,
      data: {
        creativeConcept: `Editorial Studio Showcase tailored to ${courseName}`,
        visualNarrative: "Process-to-artifact progression highlighting craft and studio rigor.",
        artDirection: "Clean, high-contrast editorial framing with generous whitespace.",
        artStyle: "Documentary studio photography & crisp work-in-progress plates.",
        colorDirection: "Course-responsive neutral canvas with grounded accent tones.",
        typographyDirection: "Editorial serif headlines paired with restrained sans-serif body.",
        composition: "Asymmetric focal hero with disciplined vertical scroll rhythm.",
        heroImageConcept: "Primary course artifact in active studio context.",
        supportingVisuals: [
          "Annotated process sketch or wireframes",
          "Close-up of tools/software in workflow",
          "Structured module output preview",
          "Collaborative critique / studio atmosphere",
        ],
        imageGenerationPrompts: [
          `Editorial studio photograph representing ${courseName}, natural directional light, clean neutral background, authentic creative workspace, no text overlays`,
        ],
      },
    },
    campaign_strategy: {
      role: "Funnel and Copy Strategist",
      classification: "RECOMMENDATION",
      disclaimer: DISCLAIMER,
      generatedAt: now,
      data: {
        positioning: {
          primary: `Structured, studio-guided training for ${courseName}.`,
          supporting: "Built for learners seeking disciplined progression over fragmented self-study.",
          uniqueValueProposition: "Clear module architecture backed by documented course outcomes.",
          competitiveDifferentiation: "Intentional guided progression rather than uncurated video playlists.",
          campaignPromise: "Clarity on what you will learn, create, and practice — with zero hype.",
          proofPoints: courseFacts.modulesAndLessons.slice(0, 3),
          claimsToVerify: courseFacts.missingOrAmbiguous,
        },
        funnel: {
          awareness: "Hook with the real creative gap between tutorials and structured studio skill.",
          consideration: "Walk through documented curriculum modules, outputs, and tools.",
          conversion: "Present verified schedule, tuition, and registration CTA once approved.",
          ctaRecommendations: ["Explore the Curriculum", "Request Schedule & Details", "Reserve Your Seat"],
          objectionHandling: ["Clarify prerequisites transparently", "Confirm schedule before publishing ads"],
          leadCapture: "Simple inquiry / schedule notification form on Scroll 3.",
        },
        threeScroll: {
          scroll1Attraction: {
            hook: `Move beyond scattered tutorials with structured training in ${courseName}.`,
            valueProp: "A focused curriculum designed around real studio practice.",
            cta: "Explore Curriculum",
          },
          scroll2Consideration: {
            outcomes: courseFacts.learningOutcomes,
            curriculumHighlights: courseFacts.modulesAndLessons,
            visualNotes: "Pair each module highlight with one supporting studio visual.",
          },
          scroll3Conversion: {
            scheduleNote: "VERIFY: Confirm official batch dates before handoff.",
            pricingNote: "VERIFY: Confirm official tuition/fees before handoff.",
            cta: "Register Interest",
          },
        },
      },
    },
    seo_strategy: {
      role: "SEO Strategist",
      classification: "RECOMMENDATION",
      disclaimer: DISCLAIMER,
      generatedAt: now,
      data: {
        searchIntent: "Commercial investigation — learners comparing structured digital arts training.",
        primaryKeyword: "digital arts course Cordillera",
        relatedKeywords: ["structured creative workshop", "CSDA digital arts training"],
        seoTitle: `${courseName} | Cordillera School of Digital Arts`,
        metaDescription: `Explore curriculum, learning outcomes, and studio training details for ${courseName} at CSDA.`,
        h1: courseName,
        h2List: ["Curriculum & Modules", "What You Will Create", "Schedule & Registration"],
        imageAltText: [`Studio showcase for ${courseName}`],
        openGraphNote: "Use the approved hero image concept with clean 1200x630 crop.",
        localSeoNote: "Include verified campus/region details (Cordillera / Baguio) once confirmed.",
        intentDistinction:
          "Target structured-training queries ('course', 'workshop', 'program') rather than free-tutorial queries ('how to free tutorial').",
      },
    },
    complianceReview: {
      role: "Compliance and Quality Reviewer",
      appliedOfficialPolicyCount: kb.officialPolicy.length,
      unverifiedFlags: courseFacts.missingOrAmbiguous,
    },
  };
}
