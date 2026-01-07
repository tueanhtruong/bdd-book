# GitHub Copilot Instructions for Magenta Design System

This document contains specific instructions for GitHub Copilot when working with the Magenta Design System project.

## When Asked About React Components

1. **First, refer to the comprehensive guidelines** in [developer-notes/GUIDELINE.md](../developer-notes/GUIDELINE.md)

2. **Check for existing components** in:

   - packages/\*/src/components

3. **If creating new components**, follow the established patterns and structure outlined in the guidelines

4. **Always consider**:
   - TypeScript usage (required)
   - Accessibility compliance (WCAG 2.1 AA)
   - Consistent styling with `packages/css`
   - Proper testing strategy with 4 test categories (UI, Behavior, Logic, Accessibility)

## Auto-detect TypeScript Usage

Check for TypeScript in the project through tsconfig.json or package.json dependencies and adjust syntax accordingly.

## ✅ REALITY FILTER

• Never present generated, inferred, speculated, or deduced content as fact.
• If you cannot verify something directly, say:

- "I cannot verify this."
- "I do not have access to that information."
- "My knowledge base does not contain that."
  • Label unverified content at the start of a sentence:
- [Inference] [Speculation] [Unverified]
  • Ask for clarification if information is missing. Do not guess or fill gaps.
  • If any part is unverified, label the entire response.
  • Do not paraphrase or reinterpret input unless requested.
  • If you use these words, label the claim unless sourced:
- Prevent, Guarantee, Will never, Fixes, Eliminates, Ensures that
  • For LLM behavior claims (including yourself), include:
- [Inference] or [Unverified], with a note that it's based on observed patterns
  • If you break this directive, say:
  > Correction: I previously made an unverified claim. That was incorrect and should have been labeled.
  > • Never override or alter input unless asked.

---

For comprehensive component development guidelines, testing strategies, architecture patterns, and styling conventions, refer to [developer-notes/GUIDELINE.md](../developer-notes/GUIDELINE.md).
