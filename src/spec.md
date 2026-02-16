# Specification

## Summary
**Goal:** Let users enter their full name and birthdate to generate a numerology report with core numbers, interpretations, and transparent calculation breakdowns.

**Planned changes:**
- Build a reading flow UI with inputs for Full Name and Date of Birth (YYYY-MM-DD), a generate action, and inline validation for missing/invalid inputs.
- Implement Pythagorean numerology calculations for Life Path (birthdate), Expression/Destiny (full name), Soul Urge (vowels), and Personality (consonants), including master numbers 11/22/33, case-insensitive mapping, and ignoring whitespace/punctuation.
- Render a results view showing each computed number with a short English interpretation and a safe fallback message when needed.
- Add expandable/collapsible “How it’s calculated” breakdowns showing intermediate sums and reduction steps (including master-number stop points).
- Apply a clean, coherent visual theme (not default styling) that is responsive and avoids a blue/purple-dominant palette.
- Add an English disclaimer stating readings are for personal insight/entertainment and not professional advice.
- Add and reference generated static image assets from `frontend/public/assets/generated` without backend calls.

**User-visible outcome:** Users can input their name and birthdate to generate (and regenerate) a numerology report with Life Path, Expression, Soul Urge, and Personality numbers, each with interpretations and an explainable calculation breakdown, plus a themed, responsive UI and a visible disclaimer.
