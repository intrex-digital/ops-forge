from importlib.metadata import version

from opsforge import __version__


def test_package_metadata_matches_version() -> None:
    assert version("opsforge") == __version__
