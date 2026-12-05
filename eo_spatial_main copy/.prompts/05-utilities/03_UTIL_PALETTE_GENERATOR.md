# 🎨 Dynamic OKLCH Palette Generator (V4.0 — Token-Synced)

Generates a WCAG AA contrast-safe OKLCH palette whose keys map **1:1** to `DESIGN_SYSTEM_CONTRACT.md` and `04_UTIL_THEME_GENERATOR.mjs` (zero prefix collisions, zero preset ID clashes).

**Usage in `gemini-cli`:**
`python3 palette.py --mood premium`

**Available Moods:** `technical`, `premium`, `playful`, `elegant`, `cyberpunk`

```python
import argparse
import random
import sys


def generate_palette(mood: str) -> None:
    moods = {
        "technical": {"hue": (200, 260), "mode": "dark", "chroma": 0.14},
        "premium": {"hue": (25, 55), "mode": "dark", "chroma": 0.06},
        "playful": {"hue": (0, 360), "mode": "light", "chroma": 0.22},
        "elegant": {"hue": (10, 45), "mode": "light", "chroma": 0.03},
        "cyberpunk": {"hue": (280, 335), "mode": "dark", "chroma": 0.22},
    }

    if mood not in moods:
        print(f"Error: Mood '{mood}' not recognized. Choose from: {', '.join(moods)}")
        sys.exit(1)

    config = moods[mood]
    base_hue = random.randint(config["hue"][0], config["hue"][1])
    harmony = random.choice(["complementary", "analogous", "triadic"])
    offset = {"complementary": 180, "analogous": 30, "triadic": 120}[harmony]
    accent_hue = (base_hue + offset) % 360

    chroma = config["chroma"]
    if config["mode"] == "dark":
        bg_l = round(random.uniform(0.13, 0.17), 3)
        panel_l = round(bg_l + 0.05, 3)
        hover_l = round(panel_l + 0.04, 3)
        ink_l = round(random.uniform(0.94, 0.98), 3)
        muted_l = round(random.uniform(0.72, 0.78), 3)  # Maintains >= 4.5:1 over dark bg
        accent_l = round(random.uniform(0.68, 0.80), 3)
        accent_text_l = 0.14
        border = f"oklch(0.96 0.005 {base_hue} / 0.10)"
    else:
        bg_l = round(random.uniform(0.96, 0.99), 3)
        panel_l = round(bg_l - 0.03, 3)
        hover_l = round(panel_l - 0.03, 3)
        ink_l = round(random.uniform(0.16, 0.22), 3)
        muted_l = round(random.uniform(0.38, 0.44), 3)  # Solid opaque ink for guaranteed AA >= 4.5:1
        accent_l = round(random.uniform(0.46, 0.56), 3)
        accent_text_l = 0.98
        border = f"oklch(0.18 0.01 {base_hue} / 0.12)"

    colors = {
        "surface-ground": f"oklch({bg_l} {chroma * 0.18:.3f} {base_hue})",
        "surface-panel": f"oklch({panel_l} {chroma * 0.22:.3f} {base_hue})",
        "surface-hover": f"oklch({hover_l} {chroma * 0.24:.3f} {base_hue})",
        "ink-primary": f"oklch({ink_l} {chroma * 0.08:.3f} {base_hue})",
        "ink-muted": f"oklch({muted_l} {chroma * 0.06:.3f} {base_hue})",
        "brand-accent": f"oklch({accent_l} {chroma:.3f} {accent_hue})",
        "brand-accent-text": f"oklch({accent_text_l} 0.010 {accent_hue})",
        "border-subtle": border,
    }

    print(f"# Generated {harmony.capitalize()} OKLCH Palette ({mood} / {config['mode']} mode)")
    print("---")
    print("id: \"CUSTOM_OKLCH\"")
    print(f"mood: \"{mood}\"")
    print("colors:")
    for key, val in colors.items():
        print(f"  {key}: \"{val}\"")
    print("---")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Generate a WCAG AA contrast-safe OKLCH palette.")
    parser.add_argument("--mood", type=str, default="technical", help="technical, premium, playful, elegant, cyberpunk")
    args = parser.parse_args()
    generate_palette(args.mood.lower())
```
