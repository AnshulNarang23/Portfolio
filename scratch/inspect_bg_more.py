import os
from PIL import Image

def inspect_image(name):
    path = os.path.join(r"c:\Users\anshu\OneDrive\Desktop\Portfolio\public", name)
    if not os.path.exists(path):
        print(f"{name} not found")
        return
    
    with Image.open(path) as img:
        print(f"--- Inspecting {name} ---")
        print(f"Format: {img.format}, Size: {img.size}, Mode: {img.mode}")
        
        # Check corners
        corners = [
            (0, 0),
            (img.width - 1, 0),
            (0, img.height - 1),
            (img.width - 1, img.height - 1)
        ]
        for c in corners:
            print(f"Pixel at {c}: {img.getpixel(c)}")
            
        # Check transparency/alpha channel if PNG
        if img.mode == 'RGBA':
            has_alpha = False
            alpha_data = img.getchannel('A').getdata()
            min_a = min(alpha_data)
            max_a = max(alpha_data)
            print(f"Alpha channel range: min={min_a}, max={max_a}")
            if min_a < 255:
                has_alpha = True
                print("Image has semi-transparent or fully transparent pixels.")
                
            # Count transparent vs opaque pixels
            transparent_count = sum(1 for a in alpha_data if a == 0)
            semi_count = sum(1 for a in alpha_data if 0 < a < 255)
            opaque_count = sum(1 for a in alpha_data if a == 255)
            print(f"Transparent (A=0): {transparent_count}, Semi-transparent (0<A<255): {semi_count}, Opaque (A=255): {opaque_count}")

print("Checking assets...")
inspect_image("developer_hero.jpg")
inspect_image("developer_hero.png")
