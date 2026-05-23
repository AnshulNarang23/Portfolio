import os

def search_files(directory, query):
    matches = []
    for root, dirs, files in os.walk(directory):
        for file in files:
            if file.endswith(('.tsx', '.ts', '.css', '.html')):
                path = os.path.join(root, file)
                try:
                    with open(path, 'r', encoding='utf-8') as f:
                        for i, line in enumerate(f, 1):
                            if query in line:
                                matches.append((path, i, line.strip()))
                except Exception as e:
                    pass
    return matches

print("Searching for developer_hero:")
for m in search_files("src", "developer_hero"):
    print(f"{m[0]}:{m[1]} -> {m[2]}")
