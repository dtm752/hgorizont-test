import openpyxl
wb = openpyxl.Workbook()
ws = wb.active
ws["A1"] = "test"
wb.save("docs/program_sub_test.xlsx")
print("saved root ok")
wb.save("docs/program/nested_test.xlsx")
print("saved docs/program ok")
