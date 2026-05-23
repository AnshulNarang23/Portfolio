import os

def search_color_keywords(directory):
    keywords = ['purple', 'cyan', 'violet', 'fuchsia', 'emerald', 'teal', 'blue-500', 'indigo']
    matches = []
    for root, dirs, files in os.walk(directory):
        for file in files:
            if file.endswith(('.tsx', '.ts', '.css')):
                path = os.path.join(root, file)
                try:
                    with open(path, 'r', encoding='utf-8') as f:
                        for i, line in enumerate(f, 1):
                            for kw in keywords:
                                if kw in line.lower():
                                    matches.append((path, i, kw, line.strip()))
                except Exception as e:
                    pass
    return matches

print("Searching for color keywords in src:")
results = search_color_keywords("src")
print(f"Found {len(results)} matches.")
for m in results[:100]: # show first 100
    print(f"{m[0]}:{m[1]} ({m[2]}) -> {m[3]}")
