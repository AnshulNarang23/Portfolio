import os
from PIL import Image

def analyze_borders(name):
    path = os.path.join(r"c:\Users\anshu\OneDrive\Desktop\Portfolio\public", name)
    if not os.path.exists(path):
        print(f"{name} not found")
        return
    
    with Image.open(path) as img:
        print(f"Analyzing borders of {name}...")
        width, height = img.size
        
        # Check border rows and columns
        opaque_borders = []
        
        # Top border (y=0)
        for x in range(width):
            p = img.getpixel((x, 0))
            if len(p) == 4 and p[3] > 0:
                opaque_borders.append((x, 0, p))
            elif len(p) == 3 and p != (0,0,0):
                opaque_borders.append((x, 0, p))
                
        # Bottom border (y=height-1)
        for x in range(width):
            p = img.getpixel((x, height - 1))
            if len(p) == 4 and p[3] > 0:
                opaque_borders.append((x, height - 1, p))
            elif len(p) == 3 and p != (0,0,0):
                opaque_borders.append((x, height - 1, p))
                
        # Left border (x=0)
        for y in range(height):
            p = img.getpixel((0, y))
            if len(p) == 4 and p[3] > 0:
                opaque_borders.append((0, y, p))
            elif len(p) == 3 and p != (0,0,0):
                opaque_borders.append((0, y, p))
                
        # Right border (x=width-1)
        for y in range(height):
            p = img.getpixel((width - 1, y))
            if len(p) == 4 and p[3] > 0:
                opaque_borders.append((width - 1, y, p))
            elif len(p) == 3 and p != (0,0,0):
                opaque_borders.append((width - 1, y, p))
                
        print(f"Opaque border pixels found: {len(opaque_borders)}")
        if len(opaque_borders) > 0:
            print("First 10 opaque border pixels:", opaque_borders[:10])

analyze_borders("developer_hero.png")
