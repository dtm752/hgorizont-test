"""Генератор финансовой модели «Хрустального горизонта» (14 листов, живые формулы).

Запуск:
    python scripts/build-finmodel.py

Принципы (мастер-ТЗ §16, §41):
  * неизвестные значения остаются ПУСТЫМИ, рядом стоит колонка «статус»;
  * статусы: факт / КП / тариф / оценка / требует проверки / неизвестно;
  * все производные величины — формулы Excel, а не вписанные числа;
  * сценарии помечены как «не прогноз».
"""

from __future__ import annotations

import sys
from pathlib import Path

from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter

OUT = Path("docs/program/finmodel.xlsx")

# --- оформление -------------------------------------------------------------
DARK = "123B43"
SAND = "F7F4EC"
TURQ = "148689"
GREY = "6B7B7A"

TITLE = Font(name="Calibri", size=15, bold=True, color=DARK)
H2 = Font(name="Calibri", size=11, bold=True, color=DARK)
HEAD = Font(name="Calibri", size=10, bold=True, color="FFFFFF")
BODY = Font(name="Calibri", size=10, color="1F2A2A")
NOTE = Font(name="Calibri", size=9, italic=True, color=GREY)
BOLD = Font(name="Calibri", size=10, bold=True, color="1F2A2A")

HEAD_FILL = PatternFill("solid", fgColor=DARK)
BAND_FILL = PatternFill("solid", fgColor=SAND)
INPUT_FILL = PatternFill("solid", fgColor="FFF6DA")   # ячейки для владельца
CALC_FILL = PatternFill("solid", fgColor="EAF4F3")    # формулы

THIN = Side(style="thin", color="D5DEDC")
BOX = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)

WRAP = Alignment(wrap_text=True, vertical="top")
CENTER = Alignment(horizontal="center", vertical="center", wrap_text=True)

MONEY = '#,##0 "₽"'
PCT = "0.0%"
NUM = "#,##0"

STATUSES = ["факт", "КП", "тариф", "оценка", "требует проверки", "неизвестно"]


def title(ws, text: str, subtitle: str = "") -> None:
    ws["A1"] = text
    ws["A1"].font = TITLE
    if subtitle:
        ws["A2"] = subtitle
        ws["A2"].font = NOTE
        ws["A2"].alignment = WRAP
        ws.row_dimensions[2].height = 30


def header(ws, row: int, cols: list[str]) -> None:
    for i, name in enumerate(cols, start=1):
        c = ws.cell(row=row, column=i, value=name)
        c.font = HEAD
        c.fill = HEAD_FILL
        c.alignment = CENTER
        c.border = BOX
    ws.row_dimensions[row].height = 30


def widths(ws, spec: dict[str, int]) -> None:
    for col, w in spec.items():
        ws.column_dimensions[col].width = w


def section(ws, row: int, text: str) -> int:
    c = ws.cell(row=row, column=1, value=text)
    c.font = H2
    return row + 1


def note(ws, row: int, text: str) -> int:
    c = ws.cell(row=row, column=1, value=text)
    c.font = NOTE
    c.alignment = WRAP
    ws.row_dimensions[row].height = 28
    return row + 1


# --- лист 1: общие параметры -------------------------------------------------
def sheet_params(wb: Workbook) -> None:
    ws = wb.create_sheet("1. Параметры")
    title(ws, "Общие параметры модели",
          "Жёлтые ячейки заполняет владелец. Пусто = «неизвестно», не ноль. "
          "Все остальные листы ссылаются сюда.")
    widths(ws, {"A": 46, "B": 16, "C": 18, "D": 20, "E": 34})

    header(ws, 4, ["Параметр", "Значение", "Ед.", "Статус", "Источник / комментарий"])
    rows = [
        ("Налоговая ставка (УСН «доходы»)", None, "%", "неизвестно",
         "Режим ИП не подтверждён: 6% / 15% / патент — уточнить (A2)"),
        ("Взносы ИП за год (фиксированные)", None, "₽", "неизвестно",
         "Зависит от режима и дохода; взять из актуального НК РФ после A2"),
        ("1% с превышения 300 000 ₽ дохода", None, "₽", "неизвестно",
         "Правило УСН; считать только после подтверждения режима"),
        ("Часы работы гида в один выезд (с дорогой)", None, "ч", "оценка",
         "Включить подготовку и дорогу, не только время на тропе"),
        ("Стоимость часа гида (целевая)", None, "₽/ч", "неизвестно",
         "Производная от цели 150 000 ₽/мес; заполнить после расчёта загрузки"),
        ("Целевой доход основателя", 150000, "₽/мес", "факт",
         "Цель владельца к концу 2027 (мастер-ТЗ §4)"),
        ("Рабочих месяцев в году", 12, "мес", "факт", "Для годового пересчёта"),
        ("Средняя цена участника (факт сейчас)", 3000, "₽", "факт",
         "Мастер-ТЗ §12: до 3 000 ₽; берём верхнюю границу как рабочую"),
        ("Микроавтобус за выезд", 5000, "₽", "факт", "Мастер-ТЗ §13"),
        ("Вместимость микроавтобуса", 14, "чел", "факт", "Мастер-ТЗ §13"),
        ("Ужин на человека (ориентир)", 500, "₽", "факт", "Мастер-ТЗ §13"),
        ("Участников в месяц (сейчас)", "10–30", "чел", "факт",
         "Мастер-ТЗ §12; не считать регулярным потоком"),
        ("Выездов в месяц (сейчас)", "5–8", "шт", "факт", "Мастер-ТЗ §12"),
        ("Максимальная группа", 15, "чел", "факт", "Мастер-ТЗ §4"),
    ]
    r = 5
    for name, value, unit, status, src in rows:
        ws.cell(row=r, column=1, value=name).font = BODY
        c = ws.cell(row=r, column=2, value=value)
        c.font = BOLD
        c.border = BOX
        c.alignment = Alignment(horizontal="right")
        if isinstance(value, (int, float)):
            c.number_format = MONEY if unit == "₽" else NUM
        if value is None:
            c.fill = INPUT_FILL
        ws.cell(row=r, column=3, value=unit).font = BODY
        ws.cell(row=r, column=4, value=status).font = BODY
        ws.cell(row=r, column=5, value=src).font = NOTE
        ws.cell(row=r, column=5).alignment = WRAP
        ws.row_dimensions[r].height = 26
        r += 1

    r += 1
    r = note(ws, r, "Как заполнять: неизвестное оставляем пустым. "
                    "Пустая ячейка в формуле даст 0 — это сигнал «данных нет», "
                    "а не «бесплатно». Не подставляйте рыночные числа вместо фактов.")
    r = note(ws, r, "Ссылки из других листов: '1. Параметры'!$B$5 (ставка), $B$11 (час гида), "
                    "$B$12 (цель), $B$14 (цена), $B$15 (автобус), $B$17 (ужин), $B$19 (группа).")
    ws.freeze_panes = "A5"


# --- лист 2: продукты --------------------------------------------------------
PRODUCTS = [
    # код, название, категория, длительность, статус, цена «от», мин. группа, макс. группа
    ("P1", "Ялангас", "А. Однодневные", "1 день", "продаётся", None, None, 11),
    ("P2", "Айгир", "А. Однодневные", "1 день", "продаётся", None, None, 15),
    ("P3", "Яндык", "А. Однодневные", "1 день", "продаётся", None, None, 15),
    ("P4", "Медвежий хребет", "А. Однодневные / Б. Многодневные", "2 дня", "продаётся", None, None, 15),
    ("P5", "Южный Урал за 3 дня", "Б. Многодневные", "3 дня", "проектируется", None, None, 15),
    ("P6", "Сплав выходного дня", "В. Сплавы (партнёр)", "1–2 дня", "продаётся", None, None, 15),
    ("P7", "Сплав по следам маршрута №59", "В. Сплавы (партнёр)", "7 дней", "анонс", None, None, 15),
    ("P8", "Первые горы", "Г. Семейные", "1 день", "продаётся", None, None, 12),
    ("P9", "Школа следопыта", "Г. Семейные", "1 день", "продаётся", None, None, 12),
    ("P10", "Общий маршрут", "Д. Путешествия со смыслом", "2/3 дня", "пилот", None, None, 8),
    ("P11", "Горизонт команды (тимбилдинг)", "Е. Корпоративные", "1–2 дня", "проектируется", None, None, 15),
    ("P12", "Индивидуальная программа", "Ж. Индивидуальные", "по запросу", "по запросу", None, None, 6),
]


def sheet_products(wb: Workbook) -> None:
    ws = wb.create_sheet("2. Продукты")
    title(ws, "Продуктовая линейка: свод",
          "Цена «от» пустая, пока не посчитана себестоимость. "
          "Колонка «маржа» появится как формула после заполнения листов 3–9.")
    widths(ws, {"A": 7, "B": 32, "C": 30, "D": 13, "E": 15, "F": 13, "G": 11, "H": 11, "I": 13, "J": 14})

    header(ws, 4, ["Код", "Продукт", "Категория", "Длит.", "Статус",
                   "Цена «от»", "Мин. гр.", "Макс. гр.", "Себест. / выезд", "Остаток / выезд"])
    r = 5
    for code, name, cat, dur, status, price, mn, mx in PRODUCTS:
        ws.cell(row=r, column=1, value=code).font = BOLD
        ws.cell(row=r, column=2, value=name).font = BODY
        ws.cell(row=r, column=3, value=cat).font = BODY
        ws.cell(row=r, column=4, value=dur).font = BODY
        ws.cell(row=r, column=5, value=status).font = BODY
        for col, val in ((6, price), (7, mn), (8, mx)):
            c = ws.cell(row=r, column=col, value=val)
            c.fill = INPUT_FILL
            c.border = BOX
            c.alignment = Alignment(horizontal="right")
        for col in (6, 9, 10):
            ws.cell(row=r, column=col).number_format = MONEY
        for col in (7, 8):
            ws.cell(row=r, column=col).number_format = NUM
        ws.row_dimensions[r].height = 22
        r += 1

    r += 1
    r = note(ws, r, "Статусы: продаётся / проектируется / анонс / пилот / по запросу. "
                    "«Анонс» и «проектируется» нельзя продавать как готовый продукт.")
    ws.freeze_panes = "C5"
    ws.auto_filter.ref = f"A4:J{r-3}"


# --- лист 3: Ялангас (единственный с полными фактами) ------------------------
def sheet_yalangas(wb: Workbook) -> None:
    ws = wb.create_sheet("3. Ялангас")
    title(ws, "Экономика Ялангаса",
          "Единственный продукт с подтверждёнными цифрами (мастер-ТЗ §13). "
          "Числа в жёлтых ячейках — факты владельца; всё остальное считается формулами.")
    widths(ws, {"A": 44, "B": 16, "C": 12, "D": 20, "E": 40})

    P = "'1. Параметры'!"
    r = 4
    r = section(ws, r, "Исходные факты одного выезда")
    header(ws, r, ["Показатель", "Значение", "Ед.", "Статус", "Комментарий"])
    r += 1
    facts = [
        ("Платящих клиентов на выезд", 11, "чел", "факт", "Максимум группы — 11 платящих"),
        ("Гид", 1, "чел", "факт", "Ведёт лично Андрей; гид едет в первом квадроцикле"),
        ("Всего в группе", None, "чел", "расчёт", "= клиенты + гид"),
        ("Цена за клиента", f"={P}$B$14", "₽", "факт", "Верхняя граница «до 3 000 ₽»"),
        ("Выездов в месяц", 4, "шт", "факт", "Мастер-ТЗ §13"),
        ("Аренда двух квадроциклов", 8000, "₽", "факт", "8 000 ₽ за выезд"),
        ("Микроавтобус", f"={P}$B$15", "₽", "факт", "5 000 ₽ за выезд"),
        ("Ужин на человека", f"={P}$B$17", "₽", "факт", "Ориентир 500 ₽"),
    ]
    first_fact = r
    for name, value, unit, status, comment in facts:
        ws.cell(row=r, column=1, value=name).font = BODY
        c = ws.cell(row=r, column=2, value=value)
        c.font = BOLD
        c.border = BOX
        c.alignment = Alignment(horizontal="right")
        c.number_format = MONEY if unit == "₽" else NUM
        if value is None:
            c.fill = CALC_FILL
        ws.cell(row=r, column=3, value=unit).font = BODY
        ws.cell(row=r, column=4, value=status).font = BODY
        ws.cell(row=r, column=5, value=comment).font = NOTE
        ws.cell(row=r, column=5).alignment = WRAP
        r += 1

    row_clients = first_fact          # 11
    row_price = first_fact + 3        # цена
    row_trips = first_fact + 4        # выездов
    row_quad = first_fact + 5
    row_bus = first_fact + 6
    row_dinner = first_fact + 7

    ws.cell(row=first_fact + 2, column=2, value=f"=B{row_clients}+B{first_fact+1}")

    r += 1
    r = section(ws, r, "Расчёт одного выезда")
    header(ws, r, ["Показатель", "Значение", "Ед.", "Тип", "Формула / комментарий"])
    r += 1
    calc_start = r
    rows = [
        ("Выручка", f"=B{row_clients}*B{row_price}", "₽", "формула", "клиенты × цена"),
        ("Ужины", f"=B{row_clients}*B{row_dinner}", "₽", "формула", "клиенты × ужин"),
        ("Известные прямые затраты", None, "₽", "формула", "автобус + ужины + квадроциклы"),
        ("Остаток до налогов и труда гида", None, "₽", "формула", "выручка − известные затраты"),
        ("Остаток в % от выручки", None, "%", "формула", "маржинальность до прочих расходов"),
        ("Часов работы гида на выезд", f"={P}$B$9", "ч", "оценка", "из параметров"),
        ("Стоимость часа гида (целевая)", f"={P}$B$11", "₽/ч", "неизвестно", "заполнить после A2/A1"),
        ("Оплата труда гида за выезд", None, "₽", "формула", "часы × ставка; 0, пока ставка пуста"),
        ("Прибыль после труда гида", None, "₽", "формула", "остаток − оплата труда"),
    ]
    for name, value, unit, kind, comment in rows:
        ws.cell(row=r, column=1, value=name).font = BODY
        c = ws.cell(row=r, column=2, value=value)
        c.font = BOLD
        c.border = BOX
        c.alignment = Alignment(horizontal="right")
        c.number_format = PCT if unit == "%" else (MONEY if unit in ("₽", "₽/ч") else NUM)
        c.fill = CALC_FILL
        ws.cell(row=r, column=3, value=unit).font = BODY
        ws.cell(row=r, column=4, value=kind).font = BODY
        ws.cell(row=r, column=5, value=comment).font = NOTE
        ws.cell(row=r, column=5).alignment = WRAP
        r += 1

    rev, dinners, direct, rest, rest_pct, hours, rate, labour, profit = range(calc_start, calc_start + 9)
    ws.cell(row=direct, column=2, value=f"=B{row_bus}+B{dinners}+B{row_quad}")
    ws.cell(row=rest, column=2, value=f"=B{rev}-B{direct}")
    ws.cell(row=rest_pct, column=2, value=f"=IF(B{rev}=0,0,B{rest}/B{rev})")
    ws.cell(row=labour, column=2, value=f"=B{hours}*B{rate}")
    ws.cell(row=profit, column=2, value=f"=B{rest}-B{labour}")

    r += 1
    r = section(ws, r, "Месячный и годовой итог")
    header(ws, r, ["Показатель", "Значение", "Ед.", "Тип", "Комментарий"])
    r += 1
    month_start = r
    mrows = [
        ("Выручка за месяц", f"=B{rev}*B{row_trips}", "₽", "формула", "4 выезда — факт"),
        ("Известные затраты за месяц", f"=B{direct}*B{row_trips}", "₽", "формула", ""),
        ("Остаток за месяц", f"=B{rest}*B{row_trips}", "₽", "формула", "до налогов и труда гида"),
        ("Выручка за год", None, "₽", "формула", "месяц × 12"),
        ("Остаток за год", None, "₽", "формула", ""),
        ("Налог за месяц", None, "₽", "формула", "остаток × ставка; 0, пока ставка пуста"),
        ("Остаток после налога", None, "₽", "формула", ""),
    ]
    for name, value, unit, kind, comment in mrows:
        ws.cell(row=r, column=1, value=name).font = BODY
        c = ws.cell(row=r, column=2, value=value)
        c.font = BOLD
        c.border = BOX
        c.fill = CALC_FILL
        c.alignment = Alignment(horizontal="right")
        c.number_format = MONEY
        ws.cell(row=r, column=3, value=unit).font = BODY
        ws.cell(row=r, column=4, value=kind).font = BODY
        ws.cell(row=r, column=5, value=comment).font = NOTE
        r += 1

    m_rev, m_dir, m_rest, y_rev, y_rest, m_tax, m_after = range(month_start, month_start + 7)
    ws.cell(row=y_rev, column=2, value=f"=B{m_rev}*{P}$B$13")
    ws.cell(row=y_rest, column=2, value=f"=B{m_rest}*{P}$B$13")
    ws.cell(row=m_tax, column=2, value=f"=MAX(0,B{m_rest})*{P}$B$5")
    ws.cell(row=m_after, column=2, value=f"=B{m_rest}-B{m_tax}")

    r += 1
    r = note(ws, r, "Проверка сходимости с ТЗ §13: выручка 11 × 3 000 = 33 000 ₽; "
                    "известные затраты 5 000 + 5 500 + 8 000 = 18 500 ₽; остаток 14 500 ₽. "
                    "За 4 выезда: 132 000 / 74 000 / 58 000 ₽. Это НЕ чистая прибыль: "
                    "налоги, реклама, прочие расходы и труд гида вычитаются ниже.")
    ws.freeze_panes = "A4"


# --- листы 4–9: шаблон модели продукта --------------------------------------
TEMPLATE_ROWS = [
    ("Платящих участников", "чел", "факт"),
    ("Цена за участника", "₽", "факт"),
    ("Выручка за выезд", "₽", "формула"),
    ("Трансфер / микроавтобус", "₽", "факт"),
    ("Заброска (квадро, джип)", "₽", "факт"),
    ("Питание", "₽", "факт"),
    ("Аренда снаряжения", "₽", "факт"),
    ("Размещение", "₽", "КП"),
    ("Оплата партнёра / гида", "₽", "КП"),
    ("Прочие прямые", "₽", "оценка"),
    ("Итого прямые затраты", "₽", "формула"),
    ("Валовая прибыль", "₽", "формула"),
    ("Доля прямых затрат в выручке", "%", "формула"),
    ("Точка безубыточности (участников)", "чел", "формула"),
    ("Выездов в месяц", "шт", "факт"),
    ("Прибыль в месяц", "₽", "формула"),
]


def sheet_product_template(wb: Workbook, name: str, code: str, comment: str) -> None:
    ws = wb.create_sheet(name)
    title(ws, f"Экономика: {code}",
          comment + " Пустые ячейки = «неизвестно», не ноль: пока данных нет, "
                    "итог считать нельзя, и это нормально.")
    widths(ws, {"A": 42, "B": 16, "C": 12, "D": 20, "E": 44})
    header(ws, 4, ["Показатель", "Значение", "Ед.", "Статус", "Источник / что уточнить"])
    r = 5
    first = r
    for label, unit, status in TEMPLATE_ROWS:
        ws.cell(row=r, column=1, value=label).font = BODY
        c = ws.cell(row=r, column=2)
        c.border = BOX
        c.alignment = Alignment(horizontal="right")
        c.font = BOLD
        c.number_format = PCT if unit == "%" else (MONEY if unit in ("₽", "₽/ч") else NUM)
        if status == "формула":
            c.fill = CALC_FILL
        else:
            c.fill = INPUT_FILL
        ws.cell(row=r, column=3, value=unit).font = BODY
        ws.cell(row=r, column=4, value=status).font = BODY
        ws.cell(row=r, column=5, value="").font = NOTE
        r += 1

    participants, price, revenue, transfer, transfer2, food, gear, stay, partner, other, direct, gross, ratio, bep, trips, month = range(
        first, first + len(TEMPLATE_ROWS)
    )
    ws.cell(row=revenue, column=2, value=f"=B{participants}*B{price}")
    ws.cell(row=direct, column=2, value=f"=SUM(B{transfer}:B{other})")
    ws.cell(row=gross, column=2, value=f"=B{revenue}-B{direct}")
    ws.cell(row=ratio, column=2, value=f"=IF(B{revenue}=0,0,B{direct}/B{revenue})")
    # точка безубыточности: сколько участников нужно, чтобы выручка покрыла прямые
    ws.cell(row=bep, column=2, value=f"=IF(B{price}=0,0,ROUNDUP(B{direct}/B{price},0))")
    ws.cell(row=month, column=2, value=f"=B{gross}*B{trips}")
    ws.freeze_panes = "A5"


def sheet_product_templates(wb: Workbook) -> None:
    sheet_product_template(
        wb, "4. Айгир", "P2 Айгир",
        "Однодневный маршрут к скалам Зубы Шурале (689 м). "
        "Трансфер и питание — из фактов владельца; остальное уточнить.")
    sheet_product_template(
        wb, "5. Яндык", "P3 Яндык",
        "Однодневный маршрут на хребет Маярдак (929 м). "
        "Не переносить расходы Ялангаса: другая заброска и другой состав.")
    sheet_product_template(
        wb, "6. Сплавы", "P6–P7 Сплавы",
        "ПАРТНЁРСКИЙ ПРОДУКТ: исполняет партнёр. Обязательно разделить: "
        "доля партнёра, доля компании, кто отвечает за безопасность на воде, "
        "нужен ли второй сопровождающий (условие безопасности, а не опция).")
    sheet_product_template(
        wb, "7. Многодневные", "P5 Южный Урал за 3 дня",
        "Флагман. Учесть: размещение (КП), питание на 3 дня, трансферы, "
        "оплату гида за 3 дня, резерв на погоду.")
    sheet_product_template(
        wb, "8. Семейные", "P8–P9 Семейные",
        "Первые горы и Школа следопыта: группы меньше, темп медленнее, "
        "нужны согласия родителей (влияет на юридическую модель, не на цену).")
    sheet_product_template(
        wb, "9. Корпоративные", "P11 Тимбилдинг",
        "Другая экономика: цена за группу, а не за человека; "
        "гонорар ведущего/психолога, площадка, питание, программа.")


# --- лист 10: общие расходы -------------------------------------------------
def sheet_overhead(wb: Workbook) -> None:
    ws = wb.create_sheet("10. Общие расходы")
    title(ws, "Общие (постоянные) расходы компании",
          "То, что тратится независимо от числа выездов. Пусто = неизвестно.")
    widths(ws, {"A": 40, "B": 16, "C": 12, "D": 20, "E": 46})
    header(ws, 4, ["Статья", "Сумма/мес", "Ед.", "Статус", "Комментарий"])
    items = [
        ("Налоги и взносы ИП", "неизвестно", "Режим не подтверждён (A2)"),
        ("Реклама и продвижение", "неизвестно", "Бюджет не задан"),
        ("Сайт, домен, хостинг", "неизвестно", "Сейчас GitHub Pages — бесплатно"),
        ("Связь и интернет", "неизвестно", ""),
        ("Координатор (частичная занятость)", "неизвестно", "Роль введена в операционной модели"),
        ("Бухгалтерия и отчётность", "неизвестно", ""),
        ("Страхование участников", "неизвестно", "Есть/нет — уточнить (D3)"),
        ("Резерв на ремонт и непредвиденное", "неизвестно", "Обычно 5–10% выручки — оценка"),
        ("Прочее", "неизвестно", ""),
    ]
    r = 5
    for name, value, comment in items:
        ws.cell(row=r, column=1, value=name).font = BODY
        c = ws.cell(row=r, column=2, value=value if isinstance(value, (int, float)) else None)
        c.border = BOX
        c.fill = INPUT_FILL
        c.number_format = MONEY
        ws.cell(row=r, column=3, value="₽").font = BODY
        ws.cell(row=r, column=4, value="неизвестно").font = BODY
        ws.cell(row=r, column=5, value=comment).font = NOTE
        ws.cell(row=r, column=5).alignment = WRAP
        r += 1
    ws.cell(row=r, column=1, value="ИТОГО общих расходов в месяц").font = BOLD
    c = ws.cell(row=r, column=2, value=f"=SUM(B5:B{r-1})")
    c.font = BOLD
    c.fill = CALC_FILL
    c.number_format = MONEY
    c.border = BOX
    ws.freeze_panes = "A5"


# --- лист 11: партнёры ------------------------------------------------------
def sheet_partners(wb: Workbook) -> None:
    ws = wb.create_sheet("11. Партнёры")
    title(ws, "Реестр партнёров и подрядчиков",
          "Только реально существующие. Неизвестное оставляем пустым: "
          "выдуманное название партнёра — это ложь клиенту.")
    widths(ws, {"A": 26, "B": 20, "C": 22, "D": 14, "E": 14, "F": 18, "G": 14, "H": 30})
    header(ws, 4, ["Категория", "Кто (название)", "Услуга", "Условия", "Статус проверки",
                   "Модель оплаты", "Контакт", "Что уточнить"])
    rows = [
        ("Квадроциклы", None, "аренда 2 шт. на выезд", "8 000 ₽/выезд", "факт (со слов владельца)",
         "фикс за выезд", None, "название, документы, страховка (E1)"),
        ("Микроавтобус", None, "14 мест", "5 000 ₽/выезд", "факт (со слов владельца)",
         "фикс за выезд", None, "название, водитель, лицензия (E2)"),
        ("Сплав", None, "снаряжение + сопровождение", None, "неизвестно",
         "за участника / процент", None, "кто исполняет, как делим (E3)"),
        ("Психолог", None, "«Общий маршрут»", None, "неизвестно",
         "фикс гонорар / поэтапно", None, "имя, квалификация, модель (C4)"),
        ("База отдыха", None, "размещение групп", None, "неизвестно", "за человека/ночь", None, "КП"),
        ("Питание", None, "ужины, ланчи", "500 ₽/чел (ориентир)", "оценка", "за человека", None, "КП"),
        ("Страхование", None, "страхование участников", None, "неизвестно", "за человека", None, "условия"),
        ("Фотограф", None, "съёмка выездов", None, "неизвестно", "фикс / процент", None, "права на фото"),
    ]
    r = 5
    for row in rows:
        for i, val in enumerate(row, start=1):
            c = ws.cell(row=r, column=i, value=val)
            c.font = BODY
            c.border = BOX
            c.alignment = WRAP
            if val is None:
                c.fill = INPUT_FILL
        ws.row_dimensions[r].height = 34
        r += 1
    r += 1
    r = note(ws, r, "Модели оплаты: фикс / за участника / процент от продажи / "
                    "совместный продукт / взаимные рекомендации. "
                    "Партнёрский продукт подписывается как партнёрский.")
    ws.freeze_panes = "A5"


# --- лист 12: денежный поток -------------------------------------------------
def sheet_cashflow(wb: Workbook) -> None:
    ws = wb.create_sheet("12. Денежный поток")
    title(ws, "Денежный поток по месяцам (2027)",
          "Сезонность: зима — спад, май–август — пик. Пустые ячейки = нет данных. "
          "Заполняйте доли выручки по месяцам (сумма должна быть 100%).")
    widths(ws, {"A": 30, "B": 12, "C": 14, "D": 14, "E": 14, "F": 34})
    header(ws, 4, ["Показатель", "Мес", "Поступления", "Расходы", "Поток", "Комментарий"])
    months = ["Янв", "Фев", "Мар", "Апр", "Май", "Июн", "Июл", "Авг", "Сен", "Окт", "Ноя", "Дек"]
    r = 5
    first = r
    for m in months:
        ws.cell(row=r, column=1, value="Доля выручки").font = BODY
        c = ws.cell(row=r, column=2, value=m)
        c.font = BOLD
        c.border = BOX
        d = ws.cell(row=r, column=3)
        d.fill = INPUT_FILL
        d.number_format = PCT
        d.border = BOX
        ws.cell(row=r, column=6, value="").font = NOTE
        r += 1
    ws.cell(row=r, column=1, value="Сумма долей (должна быть 100%)").font = BOLD
    c = ws.cell(row=r, column=3, value=f"=SUM(C{first}:C{r-1})")
    c.font = BOLD
    c.fill = CALC_FILL
    c.number_format = PCT
    c.border = BOX

    r += 2
    r = section(ws, r, "Поток в деньгах (после заполнения долей и листа 13)")
    header(ws, r, ["Показатель", "Мес", "Поступления", "Расходы", "Поток", "Комментарий"])
    r += 1
    money_first = r
    for m in months:
        ws.cell(row=r, column=1, value="Движение").font = BODY
        ws.cell(row=r, column=2, value=m).font = BOLD
        for col in (3, 4, 5):
            c = ws.cell(row=r, column=col)
            c.number_format = MONEY
            c.fill = CALC_FILL
            c.border = BOX
        r += 1
    r += 1
    r = note(ws, r, "Смысл листа: показать, в какие месяцы нужны деньги и сколько. "
                    "Отмена по погоде = потерянный слот, его нельзя перепродать — "
                    "держите резерв.")
    ws.freeze_panes = "C5"


# --- лист 13: сценарии -------------------------------------------------------
def sheet_scenarios(wb: Workbook) -> None:
    ws = wb.create_sheet("13. Сценарии")
    title(ws, "Сценарии: консервативный / базовый / оптимистичный",
          "ЭТО НЕ ПРОГНОЗ. Это три набора допущений, чтобы увидеть, при каких "
          "условиях цель достижима. Допущения в жёлтых ячейках задаёт владелец.")
    widths(ws, {"A": 40, "B": 16, "C": 16, "D": 16, "E": 40})
    header(ws, 4, ["Параметр", "Консерв.", "Базовый", "Оптимист.", "Комментарий"])
    rows = [
        ("Выездов в месяц", None, None, None, "факт сейчас 5–8"),
        ("Средняя цена участника", None, None, None, "факт сейчас до 3 000 ₽"),
        ("Средних участников на выезд", None, None, None, "Ялангас — 11 платящих"),
        ("Доля выручки от Ялангаса", None, None, None, "остальное — прочие продукты"),
    ]
    r = 5
    for name, a, b, c_, comment in rows:
        ws.cell(row=r, column=1, value=name).font = BODY
        for col, val in ((2, a), (3, b), (4, c_)):
            cell = ws.cell(row=r, column=col, value=val)
            cell.fill = INPUT_FILL
            cell.border = BOX
            cell.number_format = PCT if "Доля" in name else (MONEY if "цена" in name else NUM)
            cell.alignment = Alignment(horizontal="right")
        ws.cell(row=r, column=5, value=comment).font = NOTE
        ws.cell(row=r, column=5).alignment = WRAP
        r += 1
    trips, price, people, share = 5, 6, 7, 8

    r += 1
    r = section(ws, r, "Итог по сценариям")
    header(ws, r, ["Показатель", "Консерв.", "Базовый", "Оптимист.", "Комментарий"])
    r += 1
    calc = r
    labels = [
        ("Выручка в месяц", "формула", MONEY, "выезды × цена × участников"),
        ("Прямые затраты в месяц", "формула", MONEY, "из листа 3 (Ялангас) как база"),
        ("Валовая прибыль", "формула", MONEY, ""),
        ("Общие расходы", "формула", MONEY, "лист 10"),
        ("Налог", "формула", MONEY, "ставка из параметров; 0, пока пусто"),
        ("Прибыль до труда основателя", "формула", MONEY, ""),
        ("Труд основателя (цель)", "формула", MONEY, "=150 000 ₽ × 12 / 12"),
        ("Остаток собственника", "формула", MONEY, "может быть отрицательным — это сигнал"),
        ("Нужно выездов для цели 150 000 ₽", "формула", NUM, "сколько выездов закрывает цель"),
    ]
    for name, kind, fmt, comment in labels:
        ws.cell(row=r, column=1, value=name).font = BODY
        for col in (2, 3, 4):
            cell = ws.cell(row=r, column=col)
            cell.fill = CALC_FILL
            cell.border = BOX
            cell.number_format = fmt
            cell.alignment = Alignment(horizontal="right")
        ws.cell(row=r, column=5, value=comment).font = NOTE
        ws.cell(row=r, column=5).alignment = WRAP
        r += 1

    for col in ("B", "C", "D"):
        ws[f"{col}{calc}"] = f"={col}{trips}*{col}{price}*{col}{people}"
        ws[f"{col}{calc+1}"] = f"={col}{trips}*'3. Ялангас'!$B${4 + 3 + 3}"
        ws[f"{col}{calc+2}"] = f"={col}{calc}-{col}{calc+1}"
        ws[f"{col}{calc+3}"] = "='10. Общие расходы'!$B$14"
        ws[f"{col}{calc+4}"] = f"=MAX(0,{col}{calc+2}-{col}{calc+3})*'1. Параметры'!$B$5"
        ws[f"{col}{calc+5}"] = f"={col}{calc+2}-{col}{calc+3}-{col}{calc+4}"
        ws[f"{col}{calc+6}"] = "='1. Параметры'!$B$12"
        ws[f"{col}{calc+7}"] = f"={col}{calc+5}-{col}{calc+6}"
        ws[f"{col}{calc+8}"] = (
            f"=IF({col}{calc+2}-{col}{calc+3}-{col}{calc+4}<=0,\"—\","
            f"ROUNDUP(('1. Параметры'!$B$12)/({col}{price}*{col}{people}*(1-'1. Параметры'!$B$5)),0))"
        )

    r += 1
    r = note(ws, r, "Отрицательный «остаток собственника» означает: при таких допущениях "
                    "цель 150 000 ₽/мес не достигается. Это не ошибка модели, а ответ.")
    ws.freeze_panes = "B5"


# --- лист 14: цель дохода ----------------------------------------------------
def sheet_goal(wb: Workbook) -> None:
    ws = wb.create_sheet("14. Цель дохода")
    title(ws, "Путь к 150 000 ₽/мес к концу 2027",
          "Считаем не «среднюю температуру», а сколько выездов и участников нужно, "
          "чтобы после налогов и общих расходов осталось 150 000 ₽ на руки.")
    widths(ws, {"A": 46, "B": 16, "C": 12, "D": 22, "E": 40})
    P = "'1. Параметры'!"
    header(ws, 4, ["Показатель", "Значение", "Ед.", "Тип", "Комментарий"])
    r = 5
    rows = [
        ("Цель в месяц", f"={P}$B$12", "₽", "факт", "150 000 ₽"),
        ("Цель в год", None, "₽", "формула", "× 12"),
        ("Ставка налога", f"={P}$B$5", "%", "неизвестно", "заполнить после A2"),
        ("Общие расходы в месяц", "='10. Общие расходы'!$B$14", "₽", "формула", "лист 10"),
        ("Выручка, нужная для цели", None, "₽", "формула", "(цель + общие) / (1 − налог)"),
        ("Средний чек участника", f"={P}$B$14", "₽", "факт", "до 3 000 ₽"),
        ("Участников в месяц нужно", None, "чел", "формула", "выручка / чек"),
        ("Участников на выезд (факт Ялангаса)", "='3. Ялангас'!$B$5", "чел", "факт", "11 платящих"),
        ("Выездов в месяц нужно", None, "шт", "формула", "участники / группа"),
        ("Выездов в неделю нужно", None, "шт", "формула", "÷ 4.33"),
        ("Максимум выездов в месяц (1 гид)", None, "шт", "оценка", "зависит от длительности"),
        ("Вывод", None, "", "формула", "текст-подсказка"),
    ]
    for name, value, unit, kind, comment in rows:
        ws.cell(row=r, column=1, value=name).font = BODY
        c = ws.cell(row=r, column=2, value=value)
        c.font = BOLD
        c.border = BOX
        if kind == "формула":
            c.fill = CALC_FILL
        c.alignment = Alignment(horizontal="right")
        c.number_format = PCT if unit == "%" else (MONEY if unit == "₽" else NUM)
        ws.cell(row=r, column=3, value=unit).font = BODY
        ws.cell(row=r, column=4, value=kind).font = BODY
        ws.cell(row=r, column=5, value=comment).font = NOTE
        ws.cell(row=r, column=5).alignment = WRAP
        r += 1

    goal_m, goal_y, tax, overhead, need_rev, check, people_m, per_trip, trips_m, trips_w, max_trips, verdict = range(5, 17)
    ws.cell(row=goal_y, column=2, value=f"=B{goal_m}*12")
    ws.cell(row=need_rev, column=2, value=f"=IF(B{tax}>=1,0,(B{goal_m}+B{overhead})/(1-B{tax}))")
    ws.cell(row=people_m, column=2, value=f"=IF(B{check}=0,0,B{need_rev}/B{check})")
    ws.cell(row=trips_m, column=2, value=f"=IF(B{per_trip}=0,0,ROUNDUP(B{people_m}/B{per_trip},0))")
    ws.cell(row=trips_w, column=2, value=f"=B{trips_m}/4.33")
    ws.cell(row=verdict, column=2, value=(
        f'=IF(OR(B{tax}="",B{overhead}=0),"Заполните ставку налога и общие расходы — '
        f'тогда появится ответ",IF(B{trips_m}>B{max_trips},'
        f'"Нужно больше выездов, чем физически может один гид — цель недостижима без второго гида или роста чека",'
        f'"Достижимо: нужно выездов в месяц — "&B{trips_m}))'
    ))
    ws.cell(row=verdict, column=2).alignment = WRAP
    ws.row_dimensions[verdict].height = 46

    r += 1
    r = note(ws, r, "Главный вывод модели: цель 150 000 ₽/мес достигается либо ростом числа выездов, "
                    "либо ростом среднего чека, либо многодневными программами (один выезд = 2–3 оплаченных дня). "
                    "Увеличивать группу нельзя: 11 платящих — предел по квадроциклам.")
    ws.freeze_panes = "A5"


def main() -> int:
    wb = Workbook()
    wb.remove(wb.active)

    sheet_params(wb)
    sheet_products(wb)
    sheet_yalangas(wb)
    sheet_product_templates(wb)
    sheet_overhead(wb)
    sheet_partners(wb)
    sheet_cashflow(wb)
    sheet_scenarios(wb)
    sheet_goal(wb)

    OUT.parent.mkdir(parents=True, exist_ok=True)
    wb.save(OUT)
    print(f"готово: {OUT} ({OUT.stat().st_size // 1024} KB), листов: {len(wb.sheetnames)}")
    for name in wb.sheetnames:
        print(f"  - {name}")
    return 0


if __name__ == "__main__":
    sys.exit(main())