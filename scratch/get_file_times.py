import os
import time

def get_file_info(path):
    if os.path.exists(path):
        mtime = os.path.getmtime(path)
        size = os.path.getsize(path)
        print(f"Path: {path}")
        print(f"  Modified: {time.ctime(mtime)}")
        print(f"  Size: {size} bytes")
    else:
        print(f"Path does not exist: {path}")

get_file_info(r"c:\Users\anshu\OneDrive\Desktop\Portfolio\public\developer_hero.jpg")
get_file_info(r"c:\Users\anshu\OneDrive\Desktop\Portfolio\public\developer_hero.png")
get_file_info(r"C:\Users\anshu\.gemini\antigravity\brain\cb272082-214a-4f96-9238-90fa9c398b40\media__1779520859752.jpg")
