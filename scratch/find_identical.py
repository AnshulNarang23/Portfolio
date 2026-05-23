import os
import filecmp

brain_dir = r"C:\Users\anshu\.gemini\antigravity\brain\cb272082-214a-4f96-9238-90fa9c398b40"
public_path = r"c:\Users\anshu\OneDrive\Desktop\Portfolio\public\developer_hero.png"

print("Checking which file matches public/developer_hero.png:")
if os.path.exists(public_path):
    for f in os.listdir(brain_dir):
        if f.lower().endswith('.png'):
            path = os.path.join(brain_dir, f)
            try:
                if filecmp.cmp(public_path, path, shallow=False):
                    print(f"MATCH FOUND: {f} is identical to public/developer_hero.png")
            except Exception as e:
                pass
else:
    print("public/developer_hero.png does not exist")
