import openpyxl

wb = openpyxl.load_workbook("docs/program/finmodel.xlsx", data_only=False)
ws = wb["3. Ялангас"]

fixes = {
    "B9":  ("='1. Параметры'!$B$12", "price per client = 3000 (params B12)"),
    "B12": ("='1. Параметры'!$B$13", "minibus = 5000 (params B13)"),
    "B13": ("='1. Параметры'!$B$15", "dinner per person = 500 (params B15)"),
    "B22": ("='1. Параметры'!$B$8", "guide hours per trip (params B8)"),
    "B23": ("='1. Параметры'!$B$9", "target hourly rate (params B9)"),
    "B32": ("=B29*'1. Параметры'!$B$11", "annual revenue = month * 12 (params B11)"),
    "B33": ("=B31*'1. Параметры'!$B$11", "annual remainder = month * 12 (params B11)"),
}

out = open("fix_final.txt", "w", encoding="utf-8")
for coord, (formula, note) in fixes.items():
    old = ws[coord].value
    ws[coord] = formula
    out.write(f"{coord}: {old!r} -> {formula} ({note})\n")

wb.save("finmodel_fixed.xlsx")
out.write("saved to finmodel_fixed.xlsx\n")
wb2 = openpyxl.load_workbook("finmodel_fixed.xlsx", data_only=False)
ws2 = wb2["3. Ялангас"]
for c in ["B9", "B12", "B13", "B22", "B23", "B32", "B33"]:
    out.write(f"VERIFY {c}: {ws2[c].value!r}\n")
out.close()
