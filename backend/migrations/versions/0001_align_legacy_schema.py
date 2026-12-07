from alembic import op
import sqlalchemy as sa
from sqlalchemy import inspect, text


revision = "0001_align_legacy_schema"
down_revision = None
branch_labels = None
depends_on = None


def _table_names(bind):
    return set(inspect(bind).get_table_names(schema="public"))


def _columns(bind, table_name):
    return {column["name"]: column for column in inspect(bind).get_columns(table_name, schema="public")}


def _assert_values_fit(bind, table_name, column_name, max_length):
    count = bind.execute(
        text(
            f'SELECT count(*) FROM public."{table_name}" '
            f'WHERE length("{column_name}") > :max_length'
        ),
        {"max_length": max_length},
    ).scalar_one()
    if count:
        raise RuntimeError(
            f"Cannot migrate {table_name}.{column_name}: {count} value(s) exceed "
            f"the model's {max_length}-character limit."
        )


def _assert_no_nulls(bind, table_name, column_name):
    count = bind.execute(
        text(
            f'SELECT count(*) FROM public."{table_name}" '
            f'WHERE "{column_name}" IS NULL'
        )
    ).scalar_one()
    if count:
        raise RuntimeError(
            f"Cannot migrate {table_name}.{column_name}: {count} existing value(s) are NULL."
        )


def _rename_column_if_needed(table_name, old_name, new_name, columns):
    if old_name in columns and new_name in columns:
        raise RuntimeError(
            f"Cannot migrate {table_name}: both {old_name} and {new_name} exist."
        )
    if old_name in columns:
        op.alter_column(
            table_name,
            old_name,
            new_column_name=new_name,
            existing_type=columns[old_name]["type"],
        )
    elif new_name not in columns:
        raise RuntimeError(
            f"Cannot migrate {table_name}: expected {old_name} or {new_name}."
        )


def upgrade():
    bind = op.get_bind()
    tables = _table_names(bind)

    if "users" in tables:
        columns = _columns(bind, "users")
        name_column = "full_name" if "full_name" in columns else "name"
        password_column = "hashed_password" if "hashed_password" in columns else "password"
        for column_name in (name_column, password_column, "email"):
            if column_name not in columns:
                raise RuntimeError(f"Cannot migrate users: missing {column_name}.")
        _assert_no_nulls(bind, "users", name_column)
        _assert_values_fit(bind, "users", name_column, 100)
        _assert_values_fit(bind, "users", password_column, 255)
        _assert_values_fit(bind, "users", "email", 150)

        _rename_column_if_needed("users", "full_name", "name", columns)
        columns = _columns(bind, "users")
        _rename_column_if_needed("users", "hashed_password", "password", columns)

        columns = _columns(bind, "users")
        name = columns["name"]
        if name["type"].length != 100 or name["nullable"]:
            op.alter_column(
                "users",
                "name",
                existing_type=name["type"],
                type_=sa.String(100),
                existing_nullable=name["nullable"],
                nullable=False,
            )

        password = _columns(bind, "users")["password"]
        if password["type"].length != 255:
            op.alter_column(
                "users",
                "password",
                existing_type=password["type"],
                type_=sa.String(255),
                existing_nullable=password["nullable"],
            )

        email = _columns(bind, "users")["email"]
        if email["type"].length != 150:
            op.alter_column(
                "users",
                "email",
                existing_type=email["type"],
                type_=sa.String(150),
                existing_nullable=email["nullable"],
            )

        role = _columns(bind, "users").get("role")
        if role is None:
            op.add_column(
                "users",
                sa.Column(
                    "role",
                    sa.String(50),
                    nullable=False,
                    server_default=sa.text("'intern'"),
                ),
            )
        else:
            if role["nullable"]:
                bind.execute(text("UPDATE public.users SET role = 'intern' WHERE role IS NULL"))
            if role["type"].length != 50 or role["nullable"]:
                op.alter_column(
                    "users",
                    "role",
                    existing_type=role["type"],
                    type_=sa.String(50),
                    existing_nullable=role["nullable"],
                    nullable=False,
                )
            op.alter_column(
                "users",
                "role",
                existing_type=sa.String(50),
                server_default=sa.text("'intern'"),
            )

    if "resumes" in tables:
        columns = _columns(bind, "resumes")
        for old_name, new_name in (
            ("raw_text", "extracted_text"),
            ("structured_data", "parsed_data"),
            ("created_at", "uploaded_at"),
            ("user_id", "owner_id"),
        ):
            source = old_name if old_name in columns else new_name
            if source not in columns:
                raise RuntimeError(f"Cannot migrate resumes: expected {old_name} or {new_name}.")
            _assert_no_nulls(bind, "resumes", source)
            columns = _columns(bind, "resumes")
            _rename_column_if_needed("resumes", old_name, new_name, columns)

        columns = _columns(bind, "resumes")
        for column_name in ("filename", "is_active"):
            if column_name not in columns:
                raise RuntimeError(f"Cannot migrate resumes: missing {column_name}.")
            _assert_no_nulls(bind, "resumes", column_name)

        if "file_path" not in columns:
            op.add_column("resumes", sa.Column("file_path", sa.String(), nullable=True))

        op.alter_column(
            "resumes",
            "is_active",
            existing_type=sa.Boolean(),
            server_default=sa.text("true"),
        )
        op.alter_column(
            "resumes",
            "uploaded_at",
            existing_type=sa.DateTime(),
            server_default=sa.func.now(),
        )

        foreign_keys = inspect(bind).get_foreign_keys("resumes", schema="public")
        has_owner_foreign_key = any(
            item.get("constrained_columns") == ["owner_id"]
            and item.get("referred_table") == "users"
            and item.get("referred_columns") == ["id"]
            for item in foreign_keys
        )
        if not has_owner_foreign_key and "users" in tables:
            orphan_count = bind.execute(
                text(
                    "SELECT count(*) FROM public.resumes r "
                    "LEFT JOIN public.users u ON u.id = r.owner_id "
                    "WHERE u.id IS NULL"
                )
            ).scalar_one()
            if orphan_count:
                raise RuntimeError(
                    f"Cannot add resumes.owner_id foreign key: {orphan_count} orphan record(s) found."
                )
            op.create_foreign_key(
                "fk_resumes_owner_id_users",
                "resumes",
                "users",
                ["owner_id"],
                ["id"],
            )


def downgrade():
    bind = op.get_bind()
    tables = _table_names(bind)

    if "users" in tables and "role" in _columns(bind, "users"):
        non_default_roles = bind.execute(
            text("SELECT count(*) FROM public.users WHERE role IS DISTINCT FROM 'intern'")
        ).scalar_one()
        if non_default_roles:
            raise RuntimeError(
                "Cannot downgrade without losing non-default user roles."
            )

    if "resumes" in tables and "file_path" in _columns(bind, "resumes"):
        populated_paths = bind.execute(
            text("SELECT count(*) FROM public.resumes WHERE file_path IS NOT NULL")
        ).scalar_one()
        if populated_paths:
            raise RuntimeError(
                "Cannot downgrade without losing resume file paths."
            )
        op.drop_column("resumes", "file_path")

    if "resumes" in tables:
        columns = _columns(bind, "resumes")
        for new_name, old_name in (
            ("owner_id", "user_id"),
            ("uploaded_at", "created_at"),
            ("parsed_data", "structured_data"),
            ("extracted_text", "raw_text"),
        ):
            _rename_column_if_needed("resumes", new_name, old_name, columns)
            columns = _columns(bind, "resumes")
        op.alter_column(
            "resumes",
            "is_active",
            existing_type=sa.Boolean(),
            server_default=sa.text("false"),
        )

    if "users" in tables:
        columns = _columns(bind, "users")
        if "role" in columns:
            op.drop_column("users", "role")
        columns = _columns(bind, "users")
        if "name" in columns and "full_name" not in columns:
            op.alter_column(
                "users",
                "name",
                new_column_name="full_name",
                existing_type=columns["name"]["type"],
            )
            op.alter_column(
                "users",
                "full_name",
                existing_type=sa.String(100),
                type_=sa.String(),
                existing_nullable=False,
                nullable=True,
            )
        columns = _columns(bind, "users")
        if "password" in columns and "hashed_password" not in columns:
            op.alter_column(
                "users",
                "password",
                new_column_name="hashed_password",
                existing_type=columns["password"]["type"],
            )
            op.alter_column(
                "users",
                "hashed_password",
                existing_type=sa.String(255),
                type_=sa.String(),
                existing_nullable=False,
            )
        email = _columns(bind, "users").get("email")
        if email and email["type"].length == 150:
            op.alter_column(
                "users",
                "email",
                existing_type=sa.String(150),
                type_=sa.String(),
                existing_nullable=email["nullable"],
            )
