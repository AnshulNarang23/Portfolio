import os
from PIL import Image
import sys

def cleanup_hero_image():
    path = r"c:\Users\anshu\OneDrive\Desktop\Portfolio\public\developer_hero.png"
    out_path = r"c:\Users\anshu\OneDrive\Desktop\Portfolio\public\developer_hero_clean.png"
    
    if not os.path.exists(path):
        print("developer_hero.png not found")
        return
        
    print("Loading image...")
    img = Image.open(path).convert("RGBA")
    width, height = img.size
    pixels = img.load()
    
    print(f"Image loaded: {width}x{height}")
    
    # We will find connected components of opaque pixels (A > 0).
    # Since the character is a large connected body and the background grid consists of small disconnected elements,
    # we can do a Breadth-First Search (BFS) to find all connected opaque pixels.
    # To be extremely safe and fast, we can find the largest connected component of opaque pixels,
    # or start a BFS from the bottom row where the character's suit is grounded.
    
    visited = set()
    character_pixels = set()
    
    # We start from all opaque pixels in the bottom 5 rows (grounded character suit)
    queue = []
    for y in range(height - 5, height):
        for x in range(width):
            p = pixels[x, y]
            if p[3] > 10: # opaque or semi-opaque
                queue.append((x, y))
                visited.add((x, y))
                
    print(f"Starting BFS flood-fill from {len(queue)} ground seed pixels...")
    
    # Standard BFS
    head = 0
    while head < len(queue):
        cx, cy = queue[head]
        head += 1
        character_pixels.add((cx, cy))
        
        # Check 4-connected neighbors
        for dx, dy in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
            nx, ny = cx + dx, cy + dy
            if 0 <= nx < width and 0 <= ny < height:
                if (nx, ny) not in visited:
                    p = pixels[nx, ny]
                    if p[3] > 10: # opaque neighbor
                        visited.add((nx, ny))
                        queue.append((nx, ny))
                        
    print(f"BFS completed. Found {len(character_pixels)} character pixels out of {width*height} total pixels.")
    
    # Let's count how many opaque pixels were discarded (which are the white lines and dots!)
    discarded_count = 0
    for y in range(height):
        for x in range(width):
            p = pixels[x, y]
            if p[3] > 0 and (x, y) not in character_pixels:
                discarded_count += 1
                # Make it completely transparent!
                pixels[x, y] = (0, 0, 0, 0)
                
    print(f"Discarded {discarded_count} isolated background grid/dot pixels.")
    
    # Save the cleaned image
    img.save(out_path, "PNG")
    print(f"Cleaned image saved to {out_path}")
    
    # Also overwrite developer_hero.png with the clean version
    shutil_overwrite = True
    if shutil_overwrite:
        import shutil
        shutil.copy2(out_path, path)
        print("Overwrote public/developer_hero.png with the clean version.")

cleanup_hero_image()
