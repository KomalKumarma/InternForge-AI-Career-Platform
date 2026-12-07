import importlib

from alembic import context

from app.database import Base, engine

config = context.config

for module in (
    "user",
    "student_profile",
    "resume",
    "analysis",
    "internship",
    "project",
    "task",
    "submission",
    "code_review",
    "feedback",
    "attendance",
    "training",
    "progress",
    "notification",
    "file",
    "project_progress",
    "cv",
):
    importlib.import_module(f"app.models.{module}")

target_metadata = Base.metadata


def include_object(object_, name, type_, reflected, compare_to):
    if reflected and compare_to is None and type_ in {"table", "column"}:
        return False
    return True


def run_migrations_offline():
    context.configure(
        url=engine.url.render_as_string(hide_password=True),
        target_metadata=target_metadata,
        literal_binds=True,
        dialect_opts={"paramstyle": "named"},
        include_object=include_object,
        compare_type=True,
        compare_server_default=True,
    )
    with context.begin_transaction():
        context.run_migrations()


def run_migrations_online():
    with engine.connect() as connection:
        context.configure(
            connection=connection,
            target_metadata=target_metadata,
            include_object=include_object,
            compare_type=True,
            compare_server_default=True,
        )
        with context.begin_transaction():
            context.run_migrations()


if context.is_offline_mode():
    run_migrations_offline()
else:
    run_migrations_online()
