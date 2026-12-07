from passlib.context import CryptContext

from app.utils.security import hash_password, verify_password


def test_legacy_bcrypt_password_hashes_remain_verifiable():
    password = "Existing!Password42"
    legacy_hash = CryptContext(schemes=["bcrypt"]).hash(password)

    assert verify_password(password, legacy_hash)
    assert not verify_password("Wrong!Password42", legacy_hash)


def test_new_password_hashes_use_current_scheme():
    password = "New!Password42"
    new_hash = hash_password(password)

    assert new_hash.startswith("$pbkdf2-sha256$")
    assert verify_password(password, new_hash)
