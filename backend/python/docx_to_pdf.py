import sys
import mammoth
from xhtml2pdf import pisa

input_file = sys.argv[1]
output_file = sys.argv[2]

try:
    # Step 1: DOCX → HTML
    with open(input_file, "rb") as docx_file:
        result = mammoth.convert_to_html(docx_file)
        html = result.value

    # Optional: add basic styling
    html_content = f"""
    <html>
    <head>
        <style>
            body {{ font-family: Arial, sans-serif; }}
            h1, h2, h3 {{ color: #333; }}
            p {{ margin: 10px 0; }}
        </style>
    </head>
    <body>
        {html}
    </body>
    </html>
    """

    # Step 2: HTML → PDF
    with open(output_file, "wb") as pdf_file:
        pisa_status = pisa.CreatePDF(html_content, dest=pdf_file)

    if pisa_status.err:
        print("ERROR: PDF generation failed")
        sys.exit(1)

    print("SUCCESS")

except Exception as e:
    print("ERROR:", str(e))
    sys.exit(1)