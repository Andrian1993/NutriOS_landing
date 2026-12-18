# NutriOS --- Landing Page Specification

**Document type:** Product, UX and frontend implementation
specification\
**Project:** NutriOS --- Personal Nutrition OS\
**Target:** React.js landing page\
**Audience:** AI coding agent / frontend developer\
**Primary conversion:** Early Access / Waitlist signup\
**Content language:** English\
**Product category:** Wellness, nutrition education and meal planning

------------------------------------------------------------------------

## 0. Implementation brief for the coding agent

Build a polished, responsive landing page for **NutriOS**, a Personal
Nutrition OS that helps people organize everyday eating around their
goals, preferences, food restrictions, meal history and practical life
context.

The page must position NutriOS as a **personal nutrition planning and
education system**, not as a calorie counter, diet generator or medical
service.

### Required user journey

`Visit → Understand the value → Explore the product → Preview the app experience → Join the waitlist`

### General implementation rules

1.  Inspect the existing repository before making changes.
2.  Reuse the current framework, router, styling system, linting rules
    and package manager where practical.
3.  Do not replace or restructure working project infrastructure without
    a clear need.
4.  If the repository is an empty starter, use React + TypeScript +
    Vite.
5.  Build reusable, semantic components and keep marketing copy in a
    central content file.
6.  Do not invent backend endpoints, testimonials, customer counts,
    ratings, certifications or product capabilities.
7.  All visible controls must work. Do not render decorative controls
    that look interactive.
8.  The page must be responsive, keyboard accessible and performant.
9.  The primary interface language is English.
10. The dashboard shown on the landing page is a clearly labelled
    product concept using mock data, not a functioning application.

------------------------------------------------------------------------

# 1. Page goal

## Business goal

Convert relevant visitors into interested early users by collecting
their email address for a NutriOS waitlist or early-access programme.

## Product communication goal

Within the first screen, a visitor should understand that NutriOS:

-   brings personal nutrition context together in one place;
-   helps plan everyday meals;
-   takes goals, preferences and practical constraints into account;
-   supports learning about food and eating habits;
-   is a wellness and educational product, not medical care.

## Primary conversion

**Join the Waitlist** --- submit an email address through a real,
configured signup integration.

If no signup backend or endpoint is supplied, implement the form UI and
validation but do not simulate a successful registration. Show a clear
unavailable/not-yet-open state or leave the integration behind a
documented adapter/configuration point.

## Secondary goals

-   Encourage visitors to explore product features.
-   Explain the onboarding concept.
-   Demonstrate the future app shell.
-   Build trust through transparent safety and privacy messaging.

## Suggested measurement events

Use the project's existing analytics integration if one exists.
Otherwise, expose a small analytics adapter or document the events
without adding an unapproved third-party tracker.

-   `hero_cta_click`
-   `nav_link_click`
-   `feature_section_view`
-   `app_preview_view`
-   `waitlist_form_submit`
-   `waitlist_form_success`
-   `waitlist_form_error`

Do not send email addresses or other personal data to analytics events.

------------------------------------------------------------------------

# 2. Page sections and order

Implement the following sections in this order:

1.  Navbar
2.  Hero
3.  Problem
4.  Product Philosophy
5.  Features
6.  How It Works
7.  App Preview
8.  Real-Life Scenarios
9.  Safety & Privacy
10. Final Waitlist CTA
11. Footer

The Navbar and Footer are shared layout components. Each main content
section should have a stable `id` for anchor navigation.

------------------------------------------------------------------------

# 3. Content and section requirements

## 3.1 Navbar

**Purpose:** Provide clear navigation and persistent access to the
primary CTA.

### Content

-   Brand mark / wordmark: `NutriOS`
-   Navigation: `Product`, `Features`, `How It Works`, `About`
-   Primary CTA: `Get Early Access`

### UX

-   Sticky navigation on scroll.
-   Desktop: horizontal navigation.
-   Mobile: accessible menu button and collapsible navigation panel.
-   Anchor links scroll to the relevant section.
-   Close the mobile menu after selecting a link.
-   Close the mobile menu with Escape.
-   Do not trap focus unless the mobile menu is implemented as a modal
    dialog.
-   Keep the header compact and avoid obscuring anchor targets; use
    `scroll-margin-top` on sections.
-   The CTA scrolls to the final waitlist form.

## 3.2 Hero

**Priority:** Highest.

**Purpose:** Communicate product positioning in 3--5 seconds.

### Approved copy

Eyebrow:

`PERSONAL NUTRITION OS`

Headline:

`Better nutrition. Less guesswork.`

Description:

`Build a nutrition routine around your goals, preferences and everyday life.`

Primary CTA:

`Get Early Access`

Supporting note:

`Wellness and nutrition education, designed for everyday life.`

### Visual

Show a high-quality dashboard preview beside the copy on desktop and
below the CTA on mobile.

The preview may include:

-   daily overview;
-   planned meals;
-   meal cards;
-   a neutral food-habit insight;
-   a small personal preference summary.

### UX

-   Desktop: two-column layout, copy left and product preview right.
-   Mobile: headline, description, CTA, supporting note, then preview.
-   CTA scrolls to the waitlist section.
-   Do not place a large stock lifestyle image in place of the product
    preview.
-   The preview must not imply that the app is already publicly
    available.

## 3.3 Problem

**Purpose:** Reflect the visitor's everyday frustrations without shaming
or judging them.

Headline:

`Healthy eating shouldn't feel complicated.`

Introduce four problems:

1.  **Too many decisions** --- deciding what to eat every day takes time
    and energy.
2.  **Generic recommendations** --- one-size-fits-all plans may not
    reflect personal preferences.
3.  **Inconsistent habits** --- it can be difficult to maintain a
    routine when life changes.
4.  **Disconnected tools** --- recipes, plans, shopping lists and food
    history are often scattered.

### UX

-   Desktop: four-card grid or 2 × 2 layout.
-   Mobile: single-column cards.
-   Each card contains an icon, short title and one concise explanation.
-   Use neutral, empathetic language. Do not suggest that the visitor is
    failing.

## 3.4 Product Philosophy

**Purpose:** Explain the core differentiation: NutriOS connects multiple
pieces of personal context.

Headline:

`One system. Built around you.`

Description:

`NutriOS brings your nutrition context together to make everyday food decisions simpler.`

Show four connected inputs:

-   Goals
-   Preferences
-   Food History
-   Everyday Context

Present NutriOS as the organizing layer connecting these inputs to
practical meal-planning support.

### UX

-   Use a central NutriOS visual with four surrounding cards or nodes.
-   On mobile, convert the diagram into a clear vertical flow.
-   The visual must remain understandable without animation.
-   Do not imply that NutriOS automatically accesses calendars, health
    records, location or other external data.

## 3.5 Features

**Purpose:** Make the product tangible and explain its core modules.

Headline:

`Everything you need to plan with more confidence.`

Create six feature cards:

  -----------------------------------------------------------------------
  Feature                             Description
  ----------------------------------- -----------------------------------
  Personal Nutrition Profile          Keep goals, food preferences and
                                      relevant restrictions in one place.

  Smart Meal Planning                 Explore daily and weekly meal plans
                                      that reflect your preferences and
                                      routine.

  Recipe Discovery                    Find meal ideas and alternatives
                                      that fit your food preferences.

  Grocery Planning                    Organize ingredients and prepare a
                                      practical shopping list.

  Food Journal                        Keep a record of meals and reflect
                                      on everyday eating habits.

  Nutrition AI Assistant              Explore general food and nutrition
                                      questions with clear, educational
                                      explanations.
  -----------------------------------------------------------------------

### UX

-   Desktop: 3 columns × 2 rows.
-   Tablet: 2 columns.
-   Mobile: 1 column.
-   Cards contain an icon, title and short description.
-   Cards are informational unless a real destination or interaction is
    implemented.
-   Avoid unsupported claims such as automatic food recognition,
    real-time nutrient analysis or integrations unless those features
    are confirmed.

## 3.6 How It Works

**Purpose:** Make the product's onboarding concept easy to understand.

Headline:

`Your nutrition journey, simplified.`

Four steps:

1.  **Tell us about yourself** --- share your goals and preferences.
2.  **Build your profile** --- add food preferences, restrictions and
    everyday context.
3.  **Explore your plan** --- get meal ideas that fit your routine.
4.  **Track and adapt** --- use your food history and feedback to refine
    future planning.

### UX

-   Desktop: horizontal four-step sequence.
-   Mobile: vertical sequence.
-   Use numbered steps, short descriptions and simple icons.
-   Label this as the intended product experience if onboarding is not
    yet implemented.
-   Do not present planned capabilities as currently available
    functionality.

## 3.7 App Preview

**Priority:** Highest after Hero.

**Purpose:** Make the future NutriOS app shell visible and credible.

Headline:

`Your nutrition, all in one place.`

Description:

`One connected space for planning meals, understanding your habits and making everyday food decisions.`

### Dashboard concept

Show a desktop application frame with:

-   sidebar navigation;
-   dashboard header;
-   daily overview;
-   today's meal plan;
-   meal cards;
-   food journal preview;
-   general AI insight;
-   profile summary.

Suggested sidebar labels:

-   Home
-   Meal Planner
-   Food Journal
-   Grocery List
-   AI Assistant
-   Profile

### UX and content rules

-   Use clearly fictional mock data.
-   Add a visible `Product preview` or `Concept preview` label.
-   Do not imply that the preview is a working application.
-   Do not show medical metrics, diagnoses, clinical risk scores or
    treatment advice.
-   Do not show invented user counts, ratings or outcome statistics.
-   On mobile, show a simplified, readable preview rather than shrinking
    the desktop dashboard until text becomes illegible.
-   A static dashboard mockup is sufficient for the initial release.

## 3.8 Real-Life Scenarios

**Purpose:** Demonstrate practical relevance in ordinary situations.

Headline:

`Designed for real life, not perfect routines.`

Three scenarios:

**Busy Day**

`Your schedule is full. Explore meal ideas that require less preparation.`

**Changing Plans**

`Plans changed? Adjust your meal ideas without starting from scratch.`

**Different Preferences**

`Explore alternatives that better match your food preferences.`

### UX

-   Three responsive cards.
-   Each card includes a short scenario title, explanatory copy and
    relevant food/lifestyle image or illustration.
-   Use authentic, calm imagery.
-   Do not claim that the product automatically knows a user's schedule
    or circumstances.

## 3.9 Safety & Privacy

**Purpose:** Establish clear product boundaries and responsible
expectations.

Headline:

`Personalized support. Clear boundaries.`

Supporting points:

-   General nutrition education.
-   Everyday meal-planning assistance.
-   Consideration of user-provided preferences.
-   Transparent, non-medical information.

Include the approved safety copy in Section 9 of this document.

Privacy messaging must be factual. Do not claim encryption,
certifications, regulatory compliance, data deletion workflows or
third-party security audits unless implemented and verified.

## 3.10 Final Waitlist CTA

**Purpose:** Convert interested visitors.

Headline:

`Make nutrition work for your life.`

Description:

`Build better everyday habits with a more personal approach to meal planning.`

Form:

-   Email input.
-   `Join the Waitlist` submit button.
-   Privacy Policy link.
-   Short consent/expectations note.

Suggested helper copy:

`Join the waitlist to hear when NutriOS becomes available.`

### Form requirements

-   Validate email format.
-   Show an accessible validation message.
-   Disable duplicate submissions while a request is in progress.
-   Show loading, success and error states.
-   Preserve the email value after a recoverable error.
-   Only show success after a confirmed successful response from a real
    integration.
-   Never log submitted email addresses.
-   Do not imply that the user has joined the waitlist if no request was
    sent.

## 3.11 Footer

Include:

-   NutriOS logo / wordmark.
-   Short product description.
-   Product navigation links.
-   Privacy Policy.
-   Terms of Service.
-   Contact link, only if a real contact destination is provided.
-   Copyright notice.
-   Short statement: `NutriOS is not a medical service.`

Do not create fake legal page content or placeholder links that appear
functional. If legal destinations are not yet supplied, mark them as
implementation dependencies.

------------------------------------------------------------------------

# 4. UX and interaction logic

## 4.1 Navigation

-   Use semantic anchor links for in-page navigation.
-   Use smooth scrolling only when the visitor has not requested reduced
    motion.
-   Set `scroll-margin-top` for section headings.
-   Mobile menu button must expose `aria-expanded` and `aria-controls`.
-   Menu links must be keyboard accessible.
-   Close the menu after navigation and when Escape is pressed.
-   Ensure the sticky header does not cover focused headings or form
    controls.

## 4.2 CTA behavior

All primary CTAs should lead to the same waitlist form.

On activation:

1.  Scroll to the waitlist section.
2.  Keep the URL unchanged unless the project has an established
    anchor-routing convention.
3.  Do not unexpectedly steal focus during smooth scrolling.
4.  Allow keyboard users to reach the form naturally.

## 4.3 Waitlist state model

Implement explicit states:

-   `idle`
-   `invalid`
-   `submitting`
-   `success`
-   `error`
-   `unavailable` (when no backend is configured)

Expected behavior:

-   Empty or malformed email: show inline validation.
-   Submitting: disable submit and show progress.
-   Confirmed response: show success.
-   Failed response: show a retry-friendly error.
-   No configured integration: show a transparent unavailable message;
    do not fake success.

Keep form state local unless the existing project has an established
form-state convention.

## 4.4 Animation

-   Use subtle opacity/transform transitions only where they improve
    hierarchy.
-   Avoid scroll-jacking, parallax-heavy effects and long entrance
    sequences.
-   Content must remain visible if animation fails or is disabled.
-   Respect `prefers-reduced-motion`.
-   Avoid layout shifts caused by animated content.

## 4.5 Responsive layout

Required viewport coverage:

  Range               Layout
  ------------------- --------------
  320--767 px         Mobile
  768--1023 px        Tablet
  1024--1439 px       Desktop
  1440 px and above   Wide desktop

Guidelines:

-   Main content max-width: approximately 1200--1280 px.
-   Mobile horizontal padding: 20--24 px.
-   Desktop horizontal padding: 40--64 px.
-   No unintended horizontal scrolling at 320 px.
-   Cards reflow naturally at breakpoints.
-   Hero dashboard preview must fit the viewport.
-   Body text should remain comfortably readable.
-   Interactive targets should be at least 44 × 44 CSS pixels where
    practical.

------------------------------------------------------------------------

# 5. Visual direction

## 5.1 Design concept

**Premium Wellness SaaS + Modern Productivity App**

The visual identity should feel:

-   minimal;
-   natural;
-   calm;
-   premium;
-   structured;
-   intelligent;
-   approachable.

Avoid the look of a clinical healthcare portal or aggressive weight-loss
product.

## 5.2 Color palette

Use CSS variables/design tokens:

  Token                   Value       Usage
  ----------------------- ----------- -------------------------------
  `--color-forest`        `#172B26`   Primary dark, headings, CTA
  `--color-sage`          `#B9D7B2`   Highlights, secondary accents
  `--color-warm-white`    `#F5F5EF`   Main light background
  `--color-warm-accent`   `#E8B77D`   Small decorative accents
  `--color-text`          `#26342E`   Body text
  `--color-muted`         `#68756E`   Secondary text
  `--color-border`        `#E2E7E1`   Borders and dividers
  `--color-surface`       `#FFFFFF`   Cards and surfaces

Check all foreground/background combinations for WCAG contrast. Do not
use color alone to communicate status.

## 5.3 Typography

Preferred typeface: Inter. Manrope is an acceptable alternative if
already available in the project.

Suggested responsive sizes:

  Element       Desktop      Mobile
  --------- ----------- -----------
  H1          56--64 px   36--42 px
  H2          38--44 px   28--34 px
  H3          22--26 px   20--22 px
  Body        16--18 px       16 px
  Caption     13--14 px   13--14 px

Use a clear type scale, comfortable line-height and restrained font
weights. Avoid excessively long line lengths.

## 5.4 Shape and spacing

-   Card radius: 12--24 px.
-   Buttons: consistent radius and height.
-   Borders: subtle and consistent.
-   Shadows: soft and limited.
-   Use generous whitespace.
-   Establish a spacing scale (for example, 4, 8, 12, 16, 24, 32, 48,
    64, 80 px).
-   Avoid excessive gradients, glassmorphism and decorative blobs.

## 5.5 Imagery

Use imagery of:

-   everyday food and ingredients;
-   home meal preparation;
-   practical meal planning;
-   tasteful product UI mockups;
-   natural textures.

Avoid:

-   before/after body images;
-   scales as a central visual;
-   medical imagery;
-   exaggerated fitness imagery;
-   body-shaming or restrictive-diet messaging.

All meaningful images require appropriate alternative text. Decorative
images should have empty alt text.

------------------------------------------------------------------------

# 6. React component structure

## 6.1 Architecture principles

-   Prefer functional React components.
-   Use TypeScript if the repository supports it or is being initialized
    from scratch.
-   Keep components focused and reusable.
-   Keep page copy and repeated content in data/config files.
-   Avoid unnecessary global state.
-   Do not add a state-management library for a mostly static landing
    page.
-   Use the existing CSS approach. If none exists, CSS Modules or a
    small, maintainable global CSS/token layer is acceptable.
-   Do not add a large UI framework solely for this page.

## 6.2 Suggested folder structure

``` text
src/
├── app/
│   ├── App.tsx
│   └── main.tsx
│
├── components/
│   ├── layout/
│   │   ├── Container.tsx
│   │   ├── Section.tsx
│   │   ├── Navbar.tsx
│   │   ├── MobileMenu.tsx
│   │   └── Footer.tsx
│   │
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Icon.tsx
│   │   ├── SectionHeading.tsx
│   │   ├── FeatureCard.tsx
│   │   ├── StepCard.tsx
│   │   └── ScenarioCard.tsx
│   │
│   ├── landing/
│   │   ├── HeroSection.tsx
│   │   ├── ProblemSection.tsx
│   │   ├── PhilosophySection.tsx
│   │   ├── FeaturesSection.tsx
│   │   ├── HowItWorksSection.tsx
│   │   ├── AppPreviewSection.tsx
│   │   ├── ScenariosSection.tsx
│   │   ├── SafetySection.tsx
│   │   └── FinalCtaSection.tsx
│   │
│   ├── app-preview/
│   │   ├── DashboardPreview.tsx
│   │   ├── PreviewSidebar.tsx
│   │   ├── DailyOverview.tsx
│   │   ├── MealPlanPreview.tsx
│   │   ├── MealPreviewCard.tsx
│   │   └── AssistantInsightCard.tsx
│   │
│   └── forms/
│       └── WaitlistForm.tsx
│
├── content/
│   └── landing.ts
│
├── hooks/
│   └── useReducedMotion.ts
│
├── services/
│   └── waitlist.ts
│
├── styles/
│   ├── tokens.css
│   ├── global.css
│   └── utilities.css
│
└── assets/
    ├── images/
    └── icons/
```

Adapt the structure to the existing repository rather than forcing this
exact tree.

## 6.3 Component responsibilities

  Component             Responsibility
  --------------------- ---------------------------------------------
  `App`                 Compose the landing page
  `Container`           Consistent max-width and horizontal padding
  `Section`             Shared section spacing and anchor target
  `Navbar`              Desktop navigation and CTA
  `MobileMenu`          Accessible mobile navigation
  `HeroSection`         Main value proposition and preview
  `ProblemSection`      User pain points
  `PhilosophySection`   Connected personal context
  `FeaturesSection`     Feature grid
  `HowItWorksSection`   Four-step journey
  `AppPreviewSection`   Future app-shell demonstration
  `DashboardPreview`    Mock application UI
  `ScenariosSection`    Everyday use cases
  `SafetySection`       Safety and product boundaries
  `FinalCtaSection`     Conversion section
  `WaitlistForm`        Validation and submission states
  `Footer`              Footer links and disclaimer

## 6.4 Content model

Keep copy and repeated card content outside JSX.

Example:

``` ts
export const landingContent = {
  brand: {
    name: "NutriOS",
    tagline: "Personal Nutrition OS",
  },

  hero: {
    eyebrow: "PERSONAL NUTRITION OS",
    title: "Better nutrition. Less guesswork.",
    description:
      "Build a nutrition routine around your goals, preferences and everyday life.",
    cta: "Get Early Access",
  },

  problem: {
    title: "Healthy eating shouldn't feel complicated.",
    items: [
      {
        title: "Too many decisions",
        description:
          "Deciding what to eat every day takes time and energy.",
      },
      {
        title: "Generic recommendations",
        description:
          "One-size-fits-all plans may not reflect personal preferences.",
      },
      {
        title: "Inconsistent habits",
        description:
          "It can be difficult to maintain a routine when life changes.",
      },
      {
        title: "Disconnected tools",
        description:
          "Recipes, plans and food history are often scattered.",
      },
    ],
  },

  features: [],
  steps: [],
  scenarios: [],

  finalCta: {
    title: "Make nutrition work for your life.",
    description:
      "Build better everyday habits with a more personal approach to meal planning.",
    button: "Join the Waitlist",
  },
};
```

Complete the arrays with the approved content in Section 3. Avoid
duplicating strings across components.

## 6.5 Waitlist service boundary

Keep network behavior outside the form component.

Example interface:

``` ts
export interface WaitlistPayload {
  email: string;
}

export interface WaitlistResult {
  success: boolean;
}

export async function joinWaitlist(
  payload: WaitlistPayload
): Promise<WaitlistResult> {
  // Connect a real, configured endpoint here.
  // Do not return success from a placeholder implementation.
  throw new Error("Waitlist integration is not configured.");
}
```

The UI must handle the unconfigured state explicitly. Do not add a
made-up API URL.

## 6.6 Component quality rules

-   Use stable keys for mapped lists.
-   Avoid giant components containing the entire page.
-   Avoid unnecessary `useEffect`, `useMemo` and `useCallback`.
-   Avoid direct DOM manipulation where React state or semantic HTML is
    sufficient.
-   Use native form elements.
-   Use semantic landmarks: `header`, `nav`, `main`, `section`,
    `footer`.
-   Add descriptive props and TypeScript types where useful.
-   Keep mock dashboard data in a separate data object.
-   Ensure all links and buttons have meaningful accessible names.

------------------------------------------------------------------------

# 7. Accessibility requirements

Target: **WCAG 2.2 AA** where applicable.

## Semantic structure

-   One clear H1 on the page.
-   Use H2 for main sections and H3 for card headings.
-   Use semantic `header`, `nav`, `main`, `section` and `footer`.
-   Provide a skip link to main content.
-   Maintain logical heading order.

## Keyboard accessibility

-   All navigation links, buttons and form controls must be keyboard
    accessible.
-   Visible focus indicator on interactive elements.
-   No keyboard traps.
-   Escape closes the mobile menu.
-   Focus order follows visual and reading order.
-   Do not use clickable `div` elements where a button or link is
    appropriate.

## Screen readers

-   Accessible names for icon-only controls.
-   Mobile menu exposes expanded/collapsed state.
-   Form labels must be programmatically associated with inputs.
-   Validation errors must be associated with the relevant field.
-   Use an appropriate live region for submission status.
-   Decorative icons must be hidden from assistive technology.
-   Meaningful images require useful alt text.

## Visual accessibility

-   Meet WCAG AA contrast ratios: 4.5:1 for normal text and 3:1 for
    large text.
-   Do not communicate success/error through color alone.
-   Support browser zoom up to 200% without loss of functionality.
-   Avoid tiny text.
-   Respect `prefers-reduced-motion`.
-   Ensure content remains understandable without animation.

## Forms

-   Use a persistent visible label for email input.
-   Use `type="email"` and `autocomplete="email"`.
-   Provide clear required/invalid messaging.
-   Do not rely only on placeholder text as a label.
-   Announce success and error states accessibly.

------------------------------------------------------------------------

# 8. Performance requirements

Target a fast, stable experience on mid-range mobile devices and
ordinary broadband/mobile connections.

## Core Web Vitals targets

At the 75th percentile, where field data becomes available:

-   LCP: ≤ 2.5 seconds.
-   INP: ≤ 200 ms.
-   CLS: ≤ 0.1.

These are targets, not claims to display on the landing page.

## Asset optimization

-   Prefer AVIF or WebP for raster images.
-   Provide responsive image sizes using `srcset`/`sizes` where
    appropriate.
-   Set image width and height or aspect ratio to prevent layout shifts.
-   Lazy-load below-the-fold images.
-   Do not lazy-load the primary hero/LCP image if it is visible
    immediately.
-   Use local optimized assets where practical.
-   Avoid shipping oversized images.

## JavaScript

-   Keep dependencies lean.
-   Avoid large animation libraries unless genuinely needed.
-   Lazy-load non-critical sections only if it improves measured
    performance.
-   Avoid unnecessary client-side state.
-   Do not add analytics or tracking libraries without a project
    requirement and privacy review.

## Fonts

-   Prefer a small number of font weights.
-   Use `font-display: swap`.
-   Avoid blocking rendering on remote font services.
-   Provide a sensible system fallback.

## Rendering and stability

-   Avoid layout shifts from images, fonts and animations.
-   Avoid autoplay video.
-   Do not use heavy background video in the hero.
-   Ensure the page remains usable if optional images or animations
    fail.
-   Verify production build output and inspect browser console for
    errors.

------------------------------------------------------------------------

# 9. Safety copy and product boundaries

NutriOS is a **wellness and educational product**, not a medical
service.

## Approved primary disclaimer

Use this copy in the Safety section:

> NutriOS provides general nutrition education and meal-planning
> assistance. It is not a medical service and does not diagnose, treat,
> cure or prevent medical conditions. Its content is informational and
> is not a substitute for professional medical advice.

## Short footer disclaimer

> NutriOS is not a medical service.

## Approved positioning language

Prefer:

-   General nutrition education.
-   Everyday meal-planning assistance.
-   Food preferences and user-provided restrictions.
-   Explore meal ideas.
-   Build consistent everyday habits.
-   Make food decisions simpler.
-   Support your personal goals.
-   Learn about food and eating habits.

## Prohibited or unsupported claims

Do not use:

-   Diagnose or treat a condition.
-   Prevent or cure disease.
-   Medical diet or therapeutic diet recommendations.
-   Guaranteed weight loss.
-   Specific guaranteed weight-loss timelines.
-   Guaranteed health outcomes.
-   Replace a doctor, dietitian or other qualified professional.
-   Clinically proven, medically approved or doctor-certified unless
    independently substantiated and approved.
-   Claims that the product detects deficiencies, allergies or diseases.
-   Claims that the AI knows the user's medical condition.

## Sensitive scenarios

Do not present NutriOS as a source of individualized medical guidance
for:

-   diagnosed medical conditions;
-   pregnancy-related nutrition care;
-   eating disorders;
-   serious allergies or complex dietary restrictions;
-   infant or child therapeutic nutrition.

For requests requiring medical assessment, the product should direct
users to an appropriately qualified professional. This landing page
should not attempt to provide medical instructions.

## Privacy claims

Only describe data handling that has actually been implemented and
verified. Do not invent:

-   encryption guarantees;
-   HIPAA or GDPR compliance;
-   certifications;
-   security audits;
-   data deletion guarantees;
-   third-party privacy assurances.

If a privacy policy is not yet available, treat it as a release
dependency rather than linking to a fabricated page.

------------------------------------------------------------------------

# 10. Definition of Done

The task is complete only when all applicable items below are satisfied.

## Product and content

-   [ ] NutriOS is clearly positioned as a Personal Nutrition OS.
-   [ ] The page explains goals, preferences, food history and everyday
    context.
-   [ ] All 11 sections are implemented in the specified order.
-   [ ] All required headlines and core copy are present.
-   [ ] Product preview is clearly labelled as a concept/mockup if not
    functional.
-   [ ] No fabricated testimonials, ratings, customer counts or outcome
    statistics.
-   [ ] No unsupported feature or integration claims.
-   [ ] Safety disclaimer is visible and accurate.

## UX and responsive behavior

-   [ ] Navbar links navigate to the correct sections.
-   [ ] Sticky navigation works without obscuring content.
-   [ ] Mobile menu opens, closes and supports Escape.
-   [ ] All primary CTAs lead to the waitlist section.
-   [ ] Waitlist form validates email input.
-   [ ] Loading, success, error and unavailable states are handled
    correctly.
-   [ ] Success is never shown without a confirmed backend response.
-   [ ] Layout works at 320 px, 375 px, 768 px, 1024 px, 1440 px and
    wide desktop.
-   [ ] No unintended horizontal scrolling.
-   [ ] All interactive controls work with keyboard and pointer.

## Visual quality

-   [ ] Color tokens follow the approved palette.
-   [ ] Typography has a consistent hierarchy.
-   [ ] Spacing, card radius and button styles are consistent.
-   [ ] Hero and app preview are visually prominent.
-   [ ] Images are relevant, optimized and correctly cropped.
-   [ ] No medical, before/after or body-shaming imagery.
-   [ ] Mobile layout is intentionally designed rather than merely
    compressed.

## Accessibility

-   [ ] One H1 and logical heading hierarchy.
-   [ ] Semantic landmarks are present.
-   [ ] Skip link is available.
-   [ ] Focus states are visible.
-   [ ] Keyboard navigation works.
-   [ ] Form labels and errors are accessible.
-   [ ] Screen-reader status announcements work.
-   [ ] Contrast meets WCAG 2.2 AA requirements.
-   [ ] Reduced-motion preference is respected.
-   [ ] Images have appropriate alt attributes.

## Performance and engineering

-   [ ] Production build completes successfully.
-   [ ] No critical console errors or React warnings.
-   [ ] Images use modern formats where possible.
-   [ ] Images have dimensions/aspect ratios to prevent layout shifts.
-   [ ] Below-the-fold images are lazy-loaded.
-   [ ] Hero/LCP image is not unnecessarily lazy-loaded.
-   [ ] No unnecessary large dependencies.
-   [ ] No hardcoded fake API endpoint.
-   [ ] No personal data is written to console or analytics.
-   [ ] Components and content are maintainably separated.
-   [ ] Existing project conventions are preserved.

## Delivery requirements

The coding agent must provide:

1.  A concise summary of what was implemented.
2.  The final component/file structure.
3.  Any dependencies added and why.
4.  Any assumptions made.
5.  Waitlist integration status and required configuration.
6.  Build/test commands executed and their results.
7.  Known limitations or remaining tasks.

------------------------------------------------------------------------

# 11. Out of scope

Unless separately requested, do not implement:

-   Full authenticated NutriOS application.
-   User accounts or authentication.
-   Real meal-planning backend.
-   AI model integration.
-   Real food/nutrition database.
-   Food scanning or image recognition.
-   Medical or clinical recommendation engine.
-   Payment/subscription flow.
-   Admin dashboard.
-   Real analytics dashboard.
-   External calendar, health or grocery integrations.

The landing page should communicate the product vision and demonstrate
the future app shell without pretending that out-of-scope functionality
already exists.

------------------------------------------------------------------------

# 12. Final instruction to the AI coding agent

Implement the landing page as a production-quality, responsive React
experience that follows this specification.

Before coding, inspect the repository and report the existing stack
briefly. Then implement the page using the project's conventions.

Prioritize, in this order:

1.  Correct product positioning and safety.
2.  Strong Hero section and visual app preview.
3.  Clear information hierarchy and conversion flow.
4.  Responsive behavior and accessibility.
5.  Maintainable component architecture.
6.  Performance and visual polish.

Do not invent backend services or claim functionality that has not been
implemented. If a required integration or asset is unavailable, build a
clear integration boundary and document the dependency.

The finished result should feel like a credible premium SaaS product
landing page for a future Personal Nutrition OS, not a generic wellness
template.
