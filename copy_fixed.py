import shutil
try:
    shutil.copyfile("finmodel_fixed.xlsx", "docs/program/finmodel_corrected.xlsx")
    print("copied fixed to docs/program/finmodel_corrected.xlsx")
except Exception as e:
    print(f"copy failed: {e!r}")
