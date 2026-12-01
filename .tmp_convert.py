import io, re, sys

path = "docs/route-details.md"
with io.open(path, "r", encoding="utf-8") as f:
    lines = f.read().split("\n")

prefixes = (
    "**Кому подходит:**",
    "**Кому не подходит:**",
    "**Входит:**",
    "**Не входит:**",
    "**Взять с собой:**",
    "**Взять ребёнку:**",
)

out = []
converted = 0
for line in lines:
    if line.startswith(prefixes) and not line.startswith("- "):
        out.append("- " + line)
        converted += 1
    else:
        out.append(line)

text = "\n".join(out)
if not text.endswith("\n"):
    text += "\n"

with io.open(path, "w", encoding="utf-8", newline="\n") as f:
    f.write(text)

total = len(text.split("\n")) - 1
print("converted:", converted)
print("lines:", total)

# structural verification
blocks = re.split(r"(?m)^## (?=\d+\.)", text)
print("blocks:", len(blocks) - 1)
for b in blocks[1:]:
    title = b.split("\n")[0].strip()[:34]
    checks = {
        "title": "**Заголовок страницы:**" in b,
        "subtitle": "**Подзаголовок:**" in b,
        "fit": "- **Кому подходит:**" in b,
        "nofit": "- **Кому не подходит:**" in b,
        "prog": len(re.findall(r"(?m)^- \*\*(?:День|Утро|После)", b)),
        "sees": len(re.findall(r"(?m)^- (?!(?:\*\*Кому|\*\*Входит|\*\*Не входит|\*\*Взять|\*\*[^\r\n]*\?\*\*))", b)),
        "incl": "- **Входит:**" in b,
        "excl": "- **Не входит:**" in b,
        "bring": "- **Взять" in b,
        "prep": "**Подготовка и ограничения:**" in b,
        "weather": "**Плохая погода:**" in b,
        "faq": len(re.findall(r"(?m)^- \*\*[^\r\n]*\?\*\*", b)),
    }
    print(title, checks)

# forbidden content
print("prices:", sum(1 for l in text.split("\n") if re.search(r"₽|руб\.|рублей|тыс\.", l)))
print("dates/years:", sum(1 for l in text.split("\n") if re.search(r"\b20\d{2}\b|\b\d{2}\.\d{2}\.\d{4}\b", l)))
