import openpyxl
import sys

out = open("inspect_result.txt", "w", encoding="utf-8")

wb = openpyxl.load_workbook("docs/program/finmodel.xlsx", data_only=False)
out.write("Sheets: " + str(wb.sheetnames) + "\n")
for ws in wb.worksheets:
    out.write(f"\n=== Sheet: {ws.title} | dims={ws.dimensions} | max_row={ws.max_row} max_col={ws.max_column} ===\n")
    out.write("Merged: " + str(ws.merged_cells.ranges) + "\n")
    for row in ws.iter_rows():
        for cell in row:
            if cell.value is not None:
                v = cell.value
                if isinstance(v, str) and v.startswith("="):
                    out.write(f"  {cell.coordinate}: FORMULA={v}\n")
                else:
                    out.write(f"  {cell.coordinate}: {repr(v)}\n")
out.write("\n=== Defined names ===\n")
for name in wb.defined_names:
    out.write(name + "\n")
out.close()
print("done")
