import openpyxl

wb = openpyxl.load_workbook("finmodel_fixed.xlsx", data_only=False)
wb.save("docs/program/finmodel_fixed.xlsx")
print("saved to docs/program/finmodel_fixed.xlsx")

# Verify it reads back
wb2 = openpyxl.load_workbook("docs/program/finmodel_fixed.xlsx", data_only=False)
ws2 = wb2["3. Ялангас"]
for c in ["B9", "B12", "B13", "B22", "B23", "B32", "B33"]:
    print(f"VERIFY {c}: {ws2[c].value!r}")
