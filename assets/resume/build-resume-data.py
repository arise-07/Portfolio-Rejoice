"""Regenerate resume-data.js from edwer_rejoice_resume.pdf.

Run from the project root after replacing the resume PDF:
    python3 assets/resume/build-resume-data.py
"""
import base64
from pathlib import Path

here = Path(__file__).resolve().parent
pdf = (here / "edwer_rejoice_resume.pdf").read_bytes()
(here / "resume-data.js").write_text(
    "// Generated from edwer_rejoice_resume.pdf so the resume can be downloaded when the site is opened\n"
    "// directly from disk (file://), where browsers block normal downloads.\n"
    "// Regenerate after replacing the PDF:  python3 assets/resume/build-resume-data.py\n"
    f'window.RESUME_PDF_BASE64 = "{base64.b64encode(pdf).decode()}";\n'
)
print(f"resume-data.js updated ({len(pdf)} bytes of PDF)")
