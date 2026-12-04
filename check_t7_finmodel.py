"""Проверка finmodel.xlsx (docs/program) на конвергенцию с ТЗ §13."""
from openpyxl import load_workbook

PATH = "docs/program/finmodel.xlsx"

wb = load_workbook(PATH, data_only=False)
print("Sheets:", wb.sheetnames)

ws = wb["3. Ялангас"]
cells = ["B9", "B12", "B13", "B22", "B23", "B32", "B33"]
print("\nФормулы на листе '3. Ялангас':")
for c in cells:
    print(f"  {c}: {ws[c].value}")

wb2 = load_workbook(PATH, data_only=True)
ws2 = wb2["3. Ялангас"]
print("\nКэшированные значения на листе '3. Ялангас':")
for c in cells:
    print(f"  {c}: {ws2[c].value}")

# Параметры листа "1. Параметры"
p = wb2["1. Параметры"]
print("\nПараметры (лист '1. Параметры'):")
for row in p.iter_rows(min_row=1, max_row=16, max_col=2):
    for cell in row:
        if cell.value is not None:
            print(f"  {cell.coordinate}: {cell.value}")

# Итоги
print("\nИтоги модели (ожидаемые по ТЗ §13):")
print("  Выручка: 11 x 3 000 = 33 000 руб.")
print("  Известные затраты: 5 000 + 5 500 + 8 000 = 18 500 руб.")
print("  Остаток: 33 000 - 18 500 = 14 500 руб.")
print("  Месяц (4 выезда): 132 000 / 74 000 / 58 000 руб.")
print("  Год (х12): 1 584 000 / 696 000 руб.")
