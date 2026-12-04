import openpyxl
wb = openpyxl.Workbook()
ws = wb.active
ws["A1"] = "test"
wb.save("simple_test.xlsx")
print("saved simple_test.xlsx ok")
