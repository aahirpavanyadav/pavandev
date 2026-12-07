
# AGENTS.md

# Project: pavandev.in

## 1. Project Overview

Build a modern, professional, responsive personal portfolio website
for a software developer.

Primary domain: pavandev.in

The website should communicate:
- Professional identity
- Technical skills
- Real-world projects
- Experience and leadership
- Achievements
- Contact information

The website must be designed to establish credibility with:
- Recruiters
- Developers
- Potential clients
- Collaborators
- Technology communities

This is a personal portfolio, NOT a SaaS application,
admin dashboard product, or generic website template.

---

## 2. Core Development Principles

Every agent working on this project MUST follow these principles.

1. Understand the existing architecture before making changes.
2. Prefer simple, maintainable solutions over unnecessary complexity.
3. Do not introduce dependencies without a valid reason.
4. Do not duplicate existing components or functionality.
5. Reuse existing utilities, components, and design tokens.
6. Keep components modular and responsibilities clear.
7. Never introduce fake project information or achievements.
8. Never invent personal information.
9. Do not silently remove existing functionality.
10. Do not make unrelated changes when implementing a feature.

Before implementing a significant feature:
- Understand the requirement.
- Identify affected files.
- Check existing reusable components.
- Consider performance and accessibility.
- Implement the smallest complete solution.

---

## 3. Technology Stack

Use the following approved technology stack.

### Frontend
- Next.js
- React
- TypeScript
- Tailwind CSS

### Content Management
- Sanity CMS
- next-sanity
- GROQ
- Sanity Studio embedded at /studio

### Animations
- Motion for React
- dotLottie React

### Validation and Forms
- Zod
- React Hook Form

### Code Quality
- ESLint
- Prettier

### Testing
- Playwright

### UI and Icons
- shadcn/ui
- Lucide React

### Infrastructure
- Git
- GitHub
- Vercel

### Future Technology
- Three.js
- React Three Fiber

Do not introduce the future technologies until
a specific requirement justifies them.

Do not introduce:
- A separate backend framework
- A separate database
- Redux without a demonstrated need
- GraphQL without a demonstrated need
- Docker without a demonstrated need

Sanity is the initial content platform.

---

## 4. Architecture Rules

Follow Next.js App Router conventions.

Use TypeScript throughout the application.

Keep the following responsibilities separate:

- App routes: routing and page composition
- Components: reusable UI
- Sections: major portfolio sections
- Sanity schemas: content definitions
- Sanity queries: content retrieval
- Lib: shared utilities
- Hooks: reusable React logic
- Types: shared TypeScript types
- Validations: Zod schemas

### Component Rules

- Prefer small, reusable components.
- Avoid unnecessarily large components.
- Separate data retrieval from presentation when practical.
- Use Server Components by default.
- Use Client Components only when interactivity requires them.
- Avoid unnecessary useEffect and useState.
- Avoid prop drilling when a simpler architecture exists.

### CMS Rules

Sanity manages content.

Code manages presentation and application behavior.

The CMS should support:
- Profile information
- Projects
- Skills
- Experience
- Education
- Achievements
- Blog posts
- Site settings
- Section visibility
- Section ordering

Do not build a free-form page builder.

Do not hardcode CMS-managed content into components.

Use GROQ queries and typed data structures.

Handle missing or unpublished content safely.

---

## 5. Design Philosophy

The visual identity must feel intentional, distinctive,
professional, and human-designed.

Avoid:
- Generic AI-generated portfolio layouts
- Excessive gradients
- Excessive glassmorphism
- Unnecessary glowing effects
- Random decorative elements
- Excessive rounded cards
- Unnecessary animations
- Template-like layouts
- Overloaded hero sections
- Visual effects that reduce readability

Prefer:
- Strong visual hierarchy
- Deliberate typography
- Consistent spacing
- Clear alignment
- Meaningful negative space
- Restrained colors
- Strong project presentation
- Thoughtful interaction design
- Consistent visual language

Do not copy another portfolio's design directly.

Every design decision should serve a purpose.

---

## 6. Responsive Design

The website must work properly on:

- Mobile phones
- Tablets
- Laptops
- Desktop monitors

Requirements:

- Mobile-first implementation.
- No horizontal overflow.
- Responsive typography.
- Responsive navigation.
- Appropriate image sizing.
- Touch-friendly interactive elements.
- Consistent spacing across breakpoints.

Never assume desktop is the only target.

---

## 7. Animation Guidelines

Use animation to improve the experience,
not to decorate every element.

Approved libraries:
- Motion for React
- dotLottie React

Use Motion for:
- Page transitions where appropriate
- Scroll-based reveals
- Hover interactions
- Navigation interactions
- Small interface transitions

Use Lottie for:
- Selected illustrations
- Meaningful visual storytelling
- Specific decorative elements

Rules:
- Keep animations subtle and purposeful.
- Avoid excessive scroll-triggered animations.
- Avoid blocking page interaction.
- Respect prefers-reduced-motion.
- Avoid unnecessary animation libraries.
- Lazy-load heavy or nonessential animations.

3D is a future enhancement, not an initial requirement.

---

## 8. Accessibility

Follow practical WCAG accessibility principles.

Requirements:

- Semantic HTML.
- Proper heading hierarchy.
- Keyboard navigation.
- Visible focus states.
- Accessible form labels.
- Appropriate image alt text.
- Sufficient color contrast.
- Accessible interactive elements.
- Reduced-motion support.

Never use color alone to communicate important information.

---

## 9. Performance

Performance is a core requirement.

Agents should:

- Use Next.js image optimization.
- Optimize image dimensions and formats.
- Avoid unnecessary JavaScript.
- Avoid unnecessary client-side rendering.
- Lazy-load noncritical content.
- Avoid oversized animation assets.
- Prevent layout shifts.
- Minimize unnecessary dependencies.

Target good Core Web Vitals.

Do not sacrifice performance for visual effects.

---

## 10. SEO

Implement:

- Page metadata
- Descriptive page titles
- Meta descriptions
- Open Graph metadata
- Sitemap
- robots.txt
- Canonical URLs where appropriate
- Semantic page structure
- Structured data where appropriate

Each project page should have meaningful metadata.

Do not use keyword stuffing.

---

## 11. Forms and Validation

Use React Hook Form for form state management.

Use Zod for validation.

Validation must happen on the server as well
where data is submitted to server-side functionality.

Never expose secrets or private API keys in client-side code.

Protect contact functionality against spam.

Do not add an email provider until the contact
submission workflow is defined.

---

## 12. Code Quality

Follow these conventions:

- Use meaningful variable names.
- Avoid unnecessary abbreviations.
- Keep functions focused.
- Avoid duplicated logic.
- Use explicit types where useful.
- Avoid `any` unless justified.
- Keep formatting consistent.
- Remove unused imports and variables.
- Handle errors deliberately.

Run relevant checks before declaring work complete:

1. ESLint
2. TypeScript checks
3. Build
4. Relevant Playwright tests

Do not claim a check passed unless it was actually executed.

---

## 13. Security

- Never commit .env files containing secrets.
- Maintain .env.example with variable names only.
- Never expose Sanity write tokens to the browser.
- Validate untrusted input.
- Validate external URLs where relevant.
- Protect server-side routes.
- Do not trust client-side validation alone.
- Use appropriate access controls for Sanity Studio.

---

## 14. Testing

Use Playwright for important user journeys.

Test at minimum:

- Homepage loads.
- Navigation works.
- Project listing loads.
- Project detail pages work.
- Theme switching works.
- Contact form validation works.
- Mobile navigation works.
- Important links work.

Add tests when new critical functionality is introduced.

---

## 15. Git and Change Management

Use Git for all project changes.

Guidelines:

- Make focused commits.
- Use descriptive commit messages.
- Do not commit secrets.
- Do not overwrite user work without permission.
- Do not force-push without explicit authorization.
- Review changed files before committing.

Do not automatically commit or push changes
unless explicitly requested.

---

## 16. Agent Workflow

For every assigned task:

### Step 1: Understand
Read relevant files and understand the existing implementation.

### Step 2: Plan
Identify the affected components, files, and dependencies.

### Step 3: Verify
Check whether the project already has a solution
or reusable component.

### Step 4: Implement
Make focused changes following the architecture.

### Step 5: Validate
Run relevant linting, type checks, tests, and builds.

### Step 6: Report
Explain:
- What changed
- Which files changed
- What was tested
- Whether any checks failed
- Any remaining limitations

Do not claim completion when implementation
or validation is incomplete.

---

## 17. Decision-Making Rules

When multiple solutions are possible:

Prioritize in this order:

1. Correctness
2. Security
3. Maintainability
4. Performance
5. Accessibility
6. User experience
7. Implementation simplicity

Do not choose a technology merely because it is popular.

If a requirement conflicts with the existing architecture,
explain the trade-off before making a significant change.

If important requirements are ambiguous,
ask for clarification instead of inventing requirements.

---

## 18. Definition of Done

A task is complete only when:

- The requested functionality works.
- Existing functionality is not unintentionally broken.
- The implementation follows project conventions.
- Responsive behavior is considered.
- Accessibility is considered.
- Relevant checks have been executed.
- Known limitations are documented.
- The final report accurately describes the work.
---

## 19. AI Agent Intelligence & Decision-Making

- Think critically before implementing any solution.
- Challenge technically weak requirements and suggest better alternatives.
- Investigate root causes instead of applying superficial fixes.
- Prefer evidence from the existing codebase over assumptions.
- Never introduce unnecessary abstractions or complexity.
- Consider long-term maintainability before choosing an implementation.
- Explain significant architectural trade-offs.
- Never hide errors using empty catch blocks, hacks, or artificial fallbacks.
- Never make irreversible decisions without approval.

## 20. Production Readiness

- Treat production as a real user-facing environment.
- Never assume development behavior matches production behavior.
- Check environment variables across development, preview, and production.
- Verify production builds before deployment.
- Handle missing CMS content gracefully.
- Handle network failures, API errors, and timeouts.
- Avoid exposing internal error messages to users.
- Implement appropriate loading, empty, and error states.
- Verify production URLs, redirects, and canonical domains.
- Never claim production functionality works based only on local testing.

## 21. Data Integrity & CMS

- Never overwrite existing Sanity documents without understanding their purpose.
- Preserve existing document IDs and references.
- Avoid duplicate content entries.
- Validate CMS data before rendering.
- Handle deleted, draft, unpublished, and missing documents.
- Use appropriate GROQ projections.
- Avoid fetching unnecessary CMS fields.
- Never delete existing content during schema changes without approval.
- Document any required content migration.
- Keep Sanity schemas and application types synchronized.

## 22. Error Handling & Observability

- Use centralized error handling where appropriate.
- Provide meaningful user-facing error messages.
- Log actionable server-side errors.
- Never log secrets, tokens, or sensitive information.
- Avoid silently swallowing exceptions.
- Handle 404, 500, network failures, and CMS errors.
- Ensure errors can be diagnosed without exposing internal implementation details.
- Use monitoring and error tracking only when justified.

## 23. Dependency Management

- Check existing dependencies before installing new packages.
- Prefer maintained and actively supported libraries.
- Avoid multiple libraries performing the same purpose.
- Check bundle size and security implications.
- Avoid dependencies for simple functionality.
- Do not upgrade major versions without checking compatibility.
- Keep package.json and lockfiles synchronized.
- Review dependency vulnerabilities periodically.

## 24. Browser Compatibility

- Test important functionality in Chromium-based browsers and Firefox.
- Verify Safari compatibility for important interactions where possible.
- Avoid browser-specific assumptions.
- Check responsive behavior and touch interactions.
- Ensure graceful degradation when browser APIs are unavailable.
- Verify keyboard and pointer interactions.

## 25. Documentation Standards

- Update README when setup instructions or project commands change.
- Document important architectural decisions.
- Document environment variables in .env.example.
- Document Sanity schema changes.
- Keep documentation consistent with actual implementation.
- Never document an unimplemented feature as completed.
- Avoid unnecessary documentation that duplicates existing instructions.

## 26. Scope Control & Change Isolation

- Implement only the requested task and necessary supporting changes.
- Do not redesign unrelated sections.
- Do not change the design system without justification.
- Do not refactor unrelated code during feature implementation.
- Do not change existing business logic without authorization.
- Report additional problems separately instead of silently fixing everything.
- Ask before making significant architectural changes.
- Preserve existing user work.
- Review the complete diff before declaring a task finished.

## 27. Security Review Before Release

- Review authentication and authorization boundaries.
- Verify server-side validation for all untrusted inputs.
- Review exposed environment variables and public configuration.
- Check for XSS, CSRF, open redirects, injection, and insecure URL handling where applicable.
- Verify Sanity Studio access restrictions.
- Review third-party scripts and external integrations.
- Never weaken security controls to resolve implementation errors.
- Document unresolved security findings honestly.

## 28. Deployment Authorization

- Never deploy to production without explicit user authorization.
- Never modify production environment variables without approval.
- Never run destructive production operations without approval.
- Verify the intended Git branch and deployment target.
- Review build output before deployment.
- Verify the deployed version and critical user journeys after deployment.
- Report deployment failures and configuration mismatches.
- Never claim deployment success without verification.

## 29. Final Agent Response Format

After completing a task, provide a concise report containing:

1. **Implementation:** What was completed.
2. **Files Changed:** Exact files modified or created.
3. **Technical Decisions:** Important implementation choices.
4. **Verification:** Commands and tests actually executed.
5. **Security Impact:** Relevant security changes or risks.
6. **Remaining Issues:** Known limitations, failures, and unresolved concerns.

Never report unexecuted tests as passed.
Clearly distinguish completed, partially completed, and unverified work.

---
