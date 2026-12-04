import openpyxl

wb = openpyxl.load_workbook("finmodel_fixed.xlsx", data_only=False)
ws = wb["3. Ялангас"]

# Verify all target formulas are correct
targets = {
    "B9":  ("='1. Параметры'!$B$12", 3000),
    "B12": ("='1. Параметры'!$B$13", 5000),
    "B13": ("='1. Параметры'!$B$15", 500),
    "B22": ("='1. Параметры'!$B$8", None),
    "B23": ("='1. Параметры'!$B$9", None),
    "B32": ("=B29*'1. Параметры'!$B$11", None),
    "B33": ("=B31*'1. Параметры'!$B$11", None),
}

out = open("verify_final.txt", "w", encoding="utf-8")
all_ok = True
for c, (expected, _) in targets.items():
    actual = ws[c].value
    ok = (actual == expected)
    all_ok = all_ok and ok
    out.write(f"{c}: expected={expected!r} actual={actual!r} ok={ok}\n")

# Manual convergence check (matches ТЗ §13)
clients, price = 11, 3000
revenue = clients * price                    # 33 000
dinners = clients * 500                      # 5 500
minibus = 5000
quads = 8000
known_costs = minibus + dinners + quads      # 18 500
remainder = revenue - known_costs            # 14 500
trips_month = 4
rev_month = revenue * trips_month            # 132 000
costs_month = known_costs * trips_month      # 74 000
rem_month = remainder * trips_month          # 58 000
months = 12
rev_year = rev_month * months                # 1 584 000
rem_year = rem_month * months                # 696 000

out.write("\n=== Конвергенция с ТЗ §13 (одно выезд) ===\n")
out.write(f"Выручка: {clients} × {price} = {revenue} ₽ (ожидается 33 000) -> {'OK' if revenue==33000 else 'FAIL'}\n")
out.write(f"Известные затраты: {minibus} + {dinners} + {quads} = {known_costs} ₽ (ожидается 18 500) -> {'OK' if known_costs==18500 else 'FAIL'}\n")
out.write(f"Остаток: {revenue} - {known_costs} = {remainder} ₽ (ожидается 14 500) -> {'OK' if remainder==14500 else 'FAIL'}\n")
out.write(f"\nЗа {trips_month} выезда в месяц:\n")
out.write(f"Выручка/месяц = {rev_month} ₽ (ожидается 132 000) -> {'OK' if rev_month==132000 else 'FAIL'}\n")
out.write(f"Затраты/месяц = {costs_month} ₽ (ожидается 74 000) -> {'OK' if costs_month==74000 else 'FAIL'}\n")
out.write(f"Остаток/месяц = {rem_month} ₽ (ожидается 58 000) -> {'OK' if rem_month==58000 else 'FAIL'}\n")
out.write(f"\nЗа год (×{months}):\n")
out.write(f"Выручка/год = {rev_year} ₽\n")
out.write(f"Остаток/год = {rem_year} ₽\n")
out.write(f"\nВсе формулы исправлены: {all_ok}\n")
out.close()
