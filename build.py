import os

os.makedirs("dist", exist_ok=True)
with open("dist/index.html", "w") as f:
    f.write("<h1>Hello from GitHub Actions</h1>")
print("built dist/index.html")
