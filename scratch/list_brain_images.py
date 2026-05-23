import os
from PIL import Image

artifact_dir = r"C:\Users\anshu\.gemini\antigravity\brain\cb272082-214a-4f96-9238-90fa9c398b40"
print(f"Listing image files in {artifact_dir}:")
for f in os.listdir(artifact_dir):
    if f.lower().endswith(('.jpg', '.jpeg', '.png')):
        path = os.path.join(artifact_dir, f)
        try:
            with Image.open(path) as img:
                print(f"Name: {f}, Format: {img.format}, Size: {img.size}, Mode: {img.mode}")
        except Exception as e:
            print(f"Error reading {f}: {e}")
