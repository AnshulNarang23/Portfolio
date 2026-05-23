import os
from PIL import Image

brain_dir = r"C:\Users\anshu\.gemini\antigravity\brain\cb272082-214a-4f96-9238-90fa9c398b40"

def inspect_png_file(name):
    path = os.path.join(brain_dir, name)
    if not os.path.exists(path):
        print(f"{name} not found")
        return
    
    with Image.open(path) as img:
        print(f"=== Inspecting {name} ===")
        print(f"Size: {img.size}, Mode: {img.mode}")
        
        # Let's count how many transparent pixels vs non-transparent pixels
        width, height = img.size
        opaque = 0
        transparent = 0
        semi = 0
        for y in range(height):
            for x in range(width):
                p = img.getpixel((x, y))
                if len(p) == 4:
                    r, g, b, a = p
                    if a == 0:
                        transparent += 1
                    elif a == 255:
                        opaque += 1
                    else:
                        semi += 1
                else:
                    opaque += 1
                    
        total = width * height
        print(f"Total pixels: {total}")
        print(f"Transparent (A=0): {transparent} ({transparent/total*100:.1f}%)")
        print(f"Opaque (A=255): {opaque} ({opaque/total*100:.1f}%)")
        print(f"Semi-transparent (0<A<255): {semi} ({semi/total*100:.1f}%)")

inspect_png_file("media__1779521183422.png")
inspect_png_file("media__1779521634575.png")
inspect_png_file("media__1779522497008.png")
