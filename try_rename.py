import os

# Try renaming the read-only original
try:
    os.rename("docs/program/finmodel.xlsx", "docs/program/finmodel_original.xlsx")
    print("renamed original to finmodel_original.xlsx")
except Exception as e:
    print(f"rename failed: {e!r}")

# List files
for name in os.listdir("docs/program"):
    if "finmodel" in name.lower():
        print(name, os.path.getsize(os.path.join("docs/program", name)))
