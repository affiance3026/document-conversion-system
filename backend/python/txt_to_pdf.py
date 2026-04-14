from reportlab.lib.pagesizes import letter
from reportlab.pdfgen import canvas
import sys

input_path = sys.argv[1]
output_path = sys.argv[2]

# Read and normalize line endings
with open(input_path, "r", encoding="utf-8", errors="replace") as f:
    text = f.read()

# Normalize ALL line ending variants → \n
text = text.replace("\r\n", "\n").replace("\r", "\n")

# Strip any remaining non-printable control chars (except \n and \t)
import re
text = re.sub(r'[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]', '', text)

c = canvas.Canvas(output_path, pagesize=letter)
width, height = letter

x = 50
y = height - 50

lines = text.split("\n")

for line in lines:
    if y < 50:
        c.showPage()
        y = height - 50
    c.drawString(x, y, line[:1200])
    y -= 15

c.save()