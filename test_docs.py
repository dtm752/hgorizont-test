import openpyxl
wb = openpyxl.Workbook()
ws = wb.active
ws["A1"] = "test"
wb.save("docs/x_test.xlsx")
print("saved docs/x_test.xlsx ok")
