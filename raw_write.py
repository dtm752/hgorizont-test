import shutil
with open("finmodel_fixed.xlsx", "rb") as f:
    data = f.read()
try:
    with open("docs/program/finmodel_raw.xlsx", "wb") as f:
        f.write(data)
    print("wrote raw bytes to docs/program/finmodel_raw.xlsx ok")
except Exception as e:
    print(f"raw write failed: {e!r}")
