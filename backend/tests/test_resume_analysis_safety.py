from docx import Document
from reportlab.pdfgen import canvas

from app.services import groq_service
from app.services.resume_parser import extract_resume_text


def test_heuristic_resume_fallback_only_returns_explicitly_present_facts(monkeypatch):
    monkeypatch.setattr(groq_service, "_call_groq", lambda *args, **kwargs: None)

    extracted = groq_service.deep_extract_resume(
        "Contact: student@example.com\nSkills: Python, React\n"
    )

    assert extracted["_extraction_source"] == "heuristic"
    assert extracted["personal_info"]["email"] == "student@example.com"
    assert extracted["skills"]["technical_skills"] == ["Python"]
    assert extracted["skills"]["tools_frameworks"] == ["React"]
    assert extracted["skills"]["soft_skills"] == []
    assert extracted["summary"] == ""
    assert extracted["experience"] == []
    assert extracted["education"] == []
    assert extracted["projects"] == []
    assert extracted["certifications"] == []
    assert extracted["career_recommendation"] == ""


def test_pdf_and_docx_resume_text_is_extracted(tmp_path):
    pdf_path = tmp_path / "resume.pdf"
    pdf = canvas.Canvas(str(pdf_path))
    pdf.drawString(72, 720, "PDF resume text: Python and data analysis")
    pdf.save()

    docx_path = tmp_path / "resume.docx"
    document = Document()
    document.add_paragraph("DOCX resume text: React and project experience")
    document.save(docx_path)

    assert "PDF resume text" in extract_resume_text(str(pdf_path), ".pdf")
    assert "Python" in extract_resume_text(str(pdf_path), ".pdf")
    assert "DOCX resume text" in extract_resume_text(str(docx_path), ".docx")
    assert "React" in extract_resume_text(str(docx_path), ".docx")
