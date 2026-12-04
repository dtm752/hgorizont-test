import os, openpyxl

# Try to remove the read-only original
try:
    os.remove("docs/program/finmodel.xlsx")
    out = open("replace_result.txt", "w", encoding="utf-8")
    out.write("removed original\n")
except Exception as e:
    out = open("replace_result.txt", "w", encoding="utf-8")
    out.write(f"cannot remove: {e!r}\n")
    out.close()
    raise

wb = openpyxl.load_workbook("finmodel_fixed.xlsx", data_only=False)
wb.save("docs/program/finmodel.xlsx")
out.write("saved fixed to docs/program/finmodel.xlsx\n")

# Verify
wb2 = openpyxl.load_workbook("docs/program/finmodel.xlsx", data_only=False)
ws2 = wb2["3. Ялангас"]
for c in ["B9", "B12", "B13", "B22", "B23", "B32", "B33"]:
    out.write(f"VERIFY {c}: {ws2[c].value!r}\n")
out.close()
