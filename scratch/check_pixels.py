import os
from PIL import Image

def scan_image(name):
    path = os.path.join(r"c:\Users\anshu\OneDrive\Desktop\Portfolio\public", name)
    if not os.path.exists(path):
        print(f"{name} not found")
        return
    
    with Image.open(path) as img:
        print(f"--- Scanning {name} ---")
        width, height = img.size
        
        # Let's count how many pixels are bright/white and where they are
        white_pixels = []
        for y in range(0, height, 10): # sample every 10th row
            for x in range(0, width, 10): # sample every 10th column
                p = img.getpixel((x, y))
                # Check if it is a bright pixel (r > 200, g > 200, b > 200)
                if len(p) == 4:
                    r, g, b, a = p
                    if r > 200 and g > 200 and b > 200 and a > 0:
                        white_pixels.append((x, y, p))
                elif len(p) == 3:
                    r, g, b = p
                    if r > 200 and g > 200 and b > 200:
                        white_pixels.append((x, y, p))
                        
        print(f"Sampled white pixels count: {len(white_pixels)}")
        if len(white_pixels) > 0:
            print("First 20 sampled white pixels:", white_pixels[:20])

scan_image("developer_hero.png")
scan_image("developer_hero.jpg")
