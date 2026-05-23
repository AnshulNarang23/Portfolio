import os
from PIL import Image

def analyze_opaque_areas(name):
    path = os.path.join(r"c:\Users\anshu\OneDrive\Desktop\Portfolio\public", name)
    if not os.path.exists(path):
        print(f"{name} not found")
        return
    
    with Image.open(path) as img:
        width, height = img.size
        print(f"Image {name}: {width}x{height}")
        
        # We want to check for each row: what is the min and max x that are opaque?
        # This will tell us if there is a block of opaque pixels on the sides or top/bottom.
        opaque_rows = 0
        for y in range(height):
            opaque_x = []
            for x in range(width):
                p = img.getpixel((x, y))
                if p[3] > 0: # opaque
                    opaque_x.append(x)
            if len(opaque_x) > 0:
                opaque_rows += 1
                if y < 10 or y > height - 10:
                    print(f"Row {y}: opaque from x={min(opaque_x)} to x={max(opaque_x)}, count={len(opaque_x)}")
                    
        print(f"Total rows with opaque pixels: {opaque_rows} out of {height}")

analyze_opaque_areas("developer_hero.png")
