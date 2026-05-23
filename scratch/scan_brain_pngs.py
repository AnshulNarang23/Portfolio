import os
from PIL import Image

brain_dir = r"C:\Users\anshu\.gemini\antigravity\brain\cb272082-214a-4f96-9238-90fa9c398b40"
png_files = [f for f in os.listdir(brain_dir) if f.lower().endswith('.png') and 'media' in f]

print("Scanning brain PNGs for bright/white pixels in the top background (y=0 to y=100):")
for f in png_files:
    path = os.path.join(brain_dir, f)
    try:
        with Image.open(path) as img:
            width, height = img.size
            # Let's count white/bright pixels in the top 10% of the image
            white_count = 0
            opaque_count = 0
            for y in range(int(height * 0.1)):
                for x in range(width):
                    p = img.getpixel((x, y))
                    if len(p) == 4:
                        r, g, b, a = p
                        if a > 0:
                            opaque_count += 1
                            if r > 200 and g > 200 and b > 200:
                                white_count += 1
            print(f"File: {f}, Size: {width}x{height}, Opaque in top 10%: {opaque_count}, White in top 10%: {white_count}")
    except Exception as e:
        print(f"Error reading {f}: {e}")
