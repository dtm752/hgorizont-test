import openpyxl

wb = openpyxl.load_workbook("docs/program/finmodel.xlsx", data_only=False)
ws = wb["3. Ялангас"]

checks = ["B9", "B12", "B13", "B22", "B23", "B32", "B33"]
out = open("check_result.txt", "w", encoding="utf-8")
for c in checks:
    out.write(f"{c}: {ws[c].value!r}\n")
out.close()
