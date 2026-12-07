from app.models.internship import Internship
from app.routers.knowledge_base import _model_to_dict


def test_missing_internship_details_are_not_replaced_with_placeholder_data():
    internship = Internship(id=17, title="Data Intern", required_skills="")

    record = _model_to_dict(internship)

    assert record["company"] == ""
    assert record["domain"] == ""
    assert record["location"] == ""
    assert record["work_mode"] == ""
    assert record["stipend"] == ""
    assert record["duration"] == ""
    assert record["application_url"] is None
    assert record["application_deadline"] is None
    assert record["company_logo_url"] is None
