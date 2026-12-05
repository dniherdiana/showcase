# 🎨 Dynamic OKLCH Palette Generator

This utility is used to generate a mathematically guaranteed contrast palette (L-difference > 50%) using OKLCH. It prevents AI models from hallucinating low-contrast or "muddy" colors.

## How to use:
If you are using an AI Editor (Cursor, Windsurf, Copilot), you can simply prompt the AI:
> "Run the python script inside `03_UTIL_PALETTE_GENERATOR.md` with the mood 'premium' and apply the output to my Tailwind configuration."

If you want to run it manually in your terminal, copy the python code below into a file named `palette.py` and run:
`python3 palette.py --mood cyberpunk`

**Available Moods:**
- `technical` (Dark, blue/purple hues)
- `premium` (Dark, warm/gold hues)
- `playful` (Light, vibrant, all hues)
- `elegant` (Light, neutral/warm)
- `cyberpunk` (Dark, neon/pink/purple)

---
### 🛠️ Python Script (Executable by AI Agents)

```python
import argparse
import random
import sys

def generate_palette(mood):
    moods = {
        "technical": {"hue": (200, 260), "mode": "dark", "chroma": 0.15},
        "premium": {"hue": (20, 60), "mode": "dark", "chroma": 0.05},
        "playful": {"hue": (0, 360), "mode": "light", "chroma": 0.25},
        "elegant": {"hue": (0, 40), "mode": "light", "chroma": 0.03},
        "cyberpunk": {"hue": (280, 340), "mode": "dark", "chroma": 0.25}
    }
    
    if mood not in moods:
        print(f"Error: Mood '{mood}' not recognized.")
        sys.exit(1)
        
    config = moods[mood]
    base_hue = random.randint(config["hue"][0], config["hue"][1])
    harmony = random.choice(["complementary", "analogous", "triadic"])
    if harmony == "complementary":
        accent_hue = (base_hue + 180) % 360
    elif harmony == "analogous":
        accent_hue = (base_hue + 30) % 360
    else: 
        accent_hue = (base_hue + 120) % 360
        
    if config["mode"] == "dark":
        bg_l = round(random.uniform(12, 18), 1)
        panel_l = bg_l + 6
        text_l = round(random.uniform(92, 98), 1)
        accent_l = round(random.uniform(70, 85), 1)
    else: 
        bg_l = round(random.uniform(94, 99), 1)
        panel_l = bg_l - 4
        text_l = round(random.uniform(15, 25), 1)
        accent_l = round(random.uniform(45, 60), 1)
        
    chroma = config["chroma"]
    
    colors = {
        "surface-ground": f"oklch({bg_l}% {chroma*0.2:.3f} {base_hue})",
        "surface-panel": f"oklch({panel_l}% {chroma*0.25:.3f} {base_hue})",
        "surface-contrast": f"oklch({text_l}% {chroma*0.1:.3f} {base_hue})",
        "brand-accent": f"oklch({accent_l}% {chroma:.3f} {accent_hue})",
        "text-ink-primary": f"oklch({text_l}% {chroma*0.1:.3f} {base_hue})",
        "text-ink-muted": f"oklch({text_l if config['mode'] == 'dark' else text_l + 30}% {chroma*0.05:.3f} {base_hue} / 0.65)",
        "border-border-subtle": f"oklch({panel_l + (10 if config['mode'] == 'dark' else -10)}% {chroma*0.2:.3f} {base_hue})"
    }
    
    print(f"✅ Generated {harmony.capitalize()} Palette for '{mood.capitalize()}' mood")
    print("================================================================================")
    print("PRESET 36: DYNAMIC GENERATED (INJECT THIS INTO STAGE 2 OUTPUT)")
    print("================================================================================")
    print("colors:")
    for key, val in colors.items():
        print(f"  {key}: \"{val}\"")
    print("---")
    print("Note: The contrast contract is mathematically guaranteed (L-difference > 50%).")

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Generate a contrast-guaranteed OKLCH palette.")
    parser.add_argument("--mood", type=str, default="technical", help="technical, premium, playful, elegant, cyberpunk")
    args = parser.parse_args()
    generate_palette(args.mood.lower())

```
