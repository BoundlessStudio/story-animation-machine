# Story character reference pipeline

## Shared references

Use the same illustration style across every story and character. Attach the [Flag the Load cover](references/cover-style/flag-the-load.png) from the sibling storytelling-machine project as the style sample. Its `scripts/story_cover.py` cover prompt calls for clean comic-book contours, flat color shapes, broad areas of light and dark, connected shadows and sharp detail at the focal subject. Carry over its rendering only. Choose faces, colors, and clothing from the manuscript.

Use the [front and back T-pose guide](poses/front-back-t-pose.png) for the geometry of both views. The stand-in's face and clothing are incidental. Place the style image first, any identity or manuscript reference next, and the pose guide last.

## Per-story workflow

1. **Choose one main appearance for each cast member.** Read the manuscript, prompt, original art and later direction. Pick the outfit and physical form an artist should use to recognize and draw this character throughout the story. Use an explicitly chosen main reference when supplied. Keep aliases under the same character. Record any scene-specific changes needed for continuity in the cast notes.

2. **Design for continuity.** Establish proportions, face, identifying features, costume and story-specific colors. Use original prompt art for applicable design details. Record the source scene and significant choices the manuscript leaves open.

3. **Generate one sheet per character.** Show exactly two full-body orthographic views of the same character in the same outfit on a plain field, at equal scale and on a common ground line. Show the front on the left and the 180-degree back on the right, both in a T-pose. Include the complete head, fingertips and feet with margins. Give one pose direction, “Use the supplied pose exactly.” Preserve the character’s actual anatomy. Specify text-free artwork in every generation and edit prompt. Put names, titles, captions and view labels in filenames, the cast index or the gallery interface.

4. **Keep props exceptional.** Default to empty hands and an empty set. Include an item only when it defines the character. Prefer a worn or stowed position that preserves the T-pose. Omit scene dressing and objects from the style sample. Record why any retained prop belongs.

5. **Review the sheet.** Compare both views at full size with the pose guide, style sample and story. Check the horizontal arm line, limbs and joints, common scale, margins and costume details on the correct anatomical sides. Inspect the whole image for lettering. Correct and reinspect before accepting.

6. **Publish one approved reference per character.** Use `~/stories/{name}/characters/<character>.png`, with the existing manuscript folder name. Keep a `README.md` with one linked row per character, the chosen look, design notes and shared references. Verify each link and decode each PNG. An approved correction replaces the same canonical file. Keep previous edits and any separately requested scene artwork outside the published directory. When processing multiple stories in turn, complete and verify each cast before starting the next.
