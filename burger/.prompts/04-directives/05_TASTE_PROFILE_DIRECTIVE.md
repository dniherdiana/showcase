# 🧠 TASTE PROFILE & MEMORY DIRECTIVE

This constitutes the instructions for the AI to memorize your specific taste profile as a developer.

================================================================================
I. HOW THE TASTE PROFILE WORKS
================================================================================

1. Every time you (the User) issue a design correction (e.g., "I dislike rounded buttons, make them square", or "Always use the Geist font"), the AI is mandated to record this decision.
2. These records must be written by the AI into the `.dniwebcraft/taste_profile.md` file using the `write_to_file` tool.
3. In subsequent projects, the AI will read this file and automatically avoid elements you have deemed undesirable.

================================================================================
II. INSTRUCTIONS FOR AI (MANDATORY READING DURING REVISIONS)
================================================================================

If the User corrects the visual style or architecture:
1. Open the `.dniwebcraft/taste_profile.md` file (create it if it does not exist).
2. Append a new point in a bulleted format.
3. Classify it under:
   - **[NEVER DO THIS]**: Elements blacklisted by the user (e.g., "Never use neon colors").
   - **[ALWAYS DO THIS]**: Elements favored by the user (e.g., "Always apply a 1px hairline border to cards").
4. When executing Stage 2 or Stage 3, the AI MUST read this file prior to code execution to prevent the recurrence of identical errors.
