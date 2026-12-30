"""Refresh Grace Companion's published source-count metadata locally."""

from pathlib import Path
import subprocess

root = Path(__file__).resolve().parent.parent
subprocess.run(
    ["node", str(root / "grace-regression-tests.cjs"), "--update-source-counts"],
    cwd=root,
    check=True,
)
