import openpyxl
wb = openpyxl.load_workbook("finmodel_fixed.xlsx", data_only=False)
wb.save("docs/program/finmodel.xlsx")
print("saved to docs/program/finmodel.xlsx")
