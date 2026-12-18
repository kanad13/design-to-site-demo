"""Structure and consistency checks for the design-to-site demo repository.

These checks protect three promises: the repository follows the numbered layout,
the workspace Claude opens leaks no answer keys, and the mockup, the copy file, and
the prompt agree with one another. They never judge a built site; probe.js does that.
"""
import html
import json
import re
import shutil
import struct
import subprocess
import unittest
from pathlib import Path

import copy_strings

ROOT = Path(__file__).resolve().parent.parent
WORKSPACE = ROOT / "030-workspace"
NUMBERED = re.compile(r"^(\d{3})-[a-z0-9]+(?:-[a-z0-9]+)*$")
NUMBERED_MD = re.compile(r"^(\d{3})-[a-z0-9]+(?:-[a-z0-9]+)*\.md$")
FENCE = re.compile(r"^```.*?^```", re.S | re.M)
LINK = re.compile(r"\[[^\]]*\]\(([^)\s]+)\)")
SKIP_NAMES = {".DS_Store"}


def repo_files() -> list[Path]:
    """Tracked and untracked-but-not-ignored files, so local build output never counts."""
    out = subprocess.run(
        ["git", "ls-files", "-co", "--exclude-standard"],
        cwd=ROOT, capture_output=True, text=True, check=True,
    ).stdout.split("\n")
    return sorted(ROOT / p for p in out if p and Path(p).name not in SKIP_NAMES and (ROOT / p).exists())


FILES = repo_files()
DIRS = {ROOT} | {p for f in FILES for p in f.parents if ROOT in p.parents}


def rel(path: Path) -> Path:
    return path.relative_to(ROOT)


def in_workspace(path: Path) -> bool:
    return WORKSPACE in path.parents or path == WORKSPACE


def visible_text(source: str) -> str:
    source = re.sub(r"<(style|script).*?</\1>", " ", source, flags=re.S)
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", source)))


def expected_layout() -> dict:
    text = (ROOT / "090-tests" / "expected_layout.js").read_text(encoding="utf-8")
    return json.loads(text.split("window.__expected = ", 1)[1].rstrip().rstrip(";"))


class LayoutTests(unittest.TestCase):
    def test_numbering_in_steps_of_ten(self):
        for directory in DIRS:
            if directory == ROOT or (in_workspace(directory) and directory != WORKSPACE):
                continue
            for part in rel(directory).parts:
                match = NUMBERED.match(part)
                self.assertTrue(match, f"{rel(directory)}: '{part}' is not NNN-kebab-case")
                self.assertEqual(int(match.group(1)) % 10, 0, f"{rel(directory)}: '{part}' is not a multiple of ten")
        for file in FILES:
            if in_workspace(file) or file.suffix != ".md" or file.name in ("README.md", "AGENTS.md"):
                continue
            match = NUMBERED_MD.match(file.name)
            self.assertTrue(match and int(match.group(1)) % 10 == 0, f"{rel(file)} needs an NNN- prefix in steps of ten")

    def test_root_holds_only_standard_files(self):
        allowed = {"README.md", "AGENTS.md", ".gitignore", "LICENSE"}
        stray = {f.name for f in FILES if f.parent == ROOT} - allowed
        self.assertFalse(stray, f"stray root files: {sorted(stray)}")

    def test_every_folder_has_readme_and_agents(self):
        for directory in DIRS:
            if in_workspace(directory) and directory != WORKSPACE:
                continue  # ADR-060 exempts workspace internals.
            for name in ("README.md", "AGENTS.md"):
                self.assertTrue((directory / name).exists(), f"{rel(directory) or '.'} lacks {name}")

    def test_markdown_links_resolve(self):
        for file in FILES:
            if file.suffix != ".md":
                continue
            body = FENCE.sub("", file.read_text(encoding="utf-8"))
            for target in LINK.findall(body):
                if re.match(r"^(https?:|mailto:|#)", target):
                    continue
                resolved = (file.parent / target.split("#")[0]).resolve()
                self.assertTrue(resolved.exists(), f"{rel(file)} links to missing {target}")
                if in_workspace(file):
                    self.assertTrue(WORKSPACE.resolve() in resolved.parents or resolved == WORKSPACE.resolve(),
                                    f"{rel(file)} links outside the workspace: {target}")

    def test_scripts_parse(self):
        for file in FILES:
            if file.suffix == ".sh":
                subprocess.run(["bash", "-n", str(file)], check=True)
        if shutil.which("node"):
            subprocess.run(["node", "--check", str(ROOT / "090-tests" / "probe.js")], check=True)

    def test_no_freshness_stamps_or_attribution(self):
        for file in FILES:
            if file.suffix == ".md":
                text = file.read_text(encoding="utf-8")
                self.assertNotRegex(text, r"(?im)^[>\s*]*last verified\**\s*:", f"{rel(file)} carries a freshness stamp")
                self.assertNotRegex(text, r"(?i)co-authored-by|generated with", f"{rel(file)} carries attribution")


class WorkspaceIsolationTests(unittest.TestCase):
    ALLOWED_TOP = {"AGENTS.md", "CLAUDE.md", "README.md", "prompt.md", "inputs", "site"}
    FORBIDDEN = ("050-design-source", "090-tests", "010-docs", "020-playbook", "mockup.html", "probe", "rubric", "ADR-")

    def workspace_files(self):
        return [f for f in FILES if in_workspace(f)]

    def test_only_expected_files_exist(self):
        for file in self.workspace_files():
            parts = file.relative_to(WORKSPACE).parts
            self.assertIn(parts[0], self.ALLOWED_TOP, f"unexpected workspace entry {rel(file)}")
            if parts[0] == "site":
                self.assertEqual(parts, ("site", ".gitkeep"), f"site/ must ship empty, found {rel(file)}")
            if parts[0] == "inputs":
                ok = parts in {("inputs", "design-desktop.png"), ("inputs", "copy.md")} or (
                    len(parts) == 3 and parts[1] == "assets" and parts[2].endswith(".svg"))
                self.assertTrue(ok, f"unexpected input {rel(file)}")

    def test_workspace_text_names_no_repository_internals(self):
        for file in self.workspace_files():
            if file.suffix in (".md", ""):
                text = file.read_text(encoding="utf-8")
                for token in self.FORBIDDEN:
                    self.assertNotIn(token, text, f"{rel(file)} mentions '{token}'")
                self.assertNotIn("](..", text, f"{rel(file)} links to a parent folder")

    def test_claude_md_only_imports_agents_md(self):
        self.assertEqual((WORKSPACE / "CLAUDE.md").read_text(encoding="utf-8").strip(), "@AGENTS.md")

    def test_workspace_rules_forbid_downloads_and_web_fonts(self):
        rules = (WORKSPACE / "AGENTS.md").read_text(encoding="utf-8").lower()
        for phrase in ("install no packages", "no web fonts", "never read or write outside"):
            self.assertIn(phrase, rules)


class KitConsistencyTests(unittest.TestCase):
    def test_mockup_shows_every_copy_string(self):
        shown = visible_text((ROOT / "050-design-source" / "mockup.html").read_text(encoding="utf-8"))
        for string in copy_strings.strings():
            self.assertIn(string, shown, f"mockup.html lacks copy.md text: {string!r}")

    def test_exported_layout_matches_copy_file(self):
        self.assertEqual(expected_layout()["copy"], copy_strings.strings(), "run 050-design-source/render_mockup.sh")

    def test_png_matches_exported_layout(self):
        data = (WORKSPACE / "inputs" / "design-desktop.png").read_bytes()
        self.assertEqual(data[:8], b"\x89PNG\r\n\x1a\n")
        width, height = struct.unpack(">II", data[16:24])
        self.assertEqual((width, height), (1440, expected_layout()["height"]), "run 050-design-source/render_mockup.sh")

    def test_system_font_everywhere(self):
        stack = 'Arial,"Liberation Sans",Helvetica,sans-serif'
        self.assertIn(stack, (ROOT / "050-design-source" / "mockup.html").read_text(encoding="utf-8"))
        prompt = (WORKSPACE / "prompt.md").read_text(encoding="utf-8")
        self.assertIn("Arial", prompt)
        self.assertIn("Liberation Sans", prompt)
        for file in FILES:
            self.assertNotIn(file.suffix.lower(), {".woff", ".woff2", ".ttf", ".otf"}, f"font file {rel(file)}")
            if file.suffix in (".html", ".md", ".css"):
                text = file.read_text(encoding="utf-8")
                self.assertNotIn("@font-face", text, rel(file))
                self.assertNotIn("fonts.googleapis", text, rel(file))

    def test_assets_are_shared_not_duplicated(self):
        svgs = [f for f in FILES if f.suffix == ".svg"]
        self.assertEqual(sorted(f.name for f in svgs), ["hero.svg", "logo.svg"])


class PlaybookTests(unittest.TestCase):
    BANNED = r"\b(css|html|javascript|dom|viewport|probe|rmse|dssim|pixels?|localhost|ports?|servers?|git|worktrees?|json|svg|png|console|responsive|breakpoints?|api)\b|agents\.md|claude\.md"

    def test_business_overview_is_plain_language(self):
        text = (ROOT / "020-playbook" / "010-business-overview.md").read_text(encoding="utf-8")
        self.assertIsNone(re.search(self.BANNED, text, re.I), re.search(self.BANNED, text, re.I))

    def test_every_audience_heading_has_a_captioned_diagram(self):
        for name in ("010-business-overview.md", "020-technical-walkthrough.md"):
            text = (ROOT / "020-playbook" / name).read_text(encoding="utf-8")
            headings = re.findall(r"^#{1,2} ", FENCE.sub("", text), re.M)
            fences = re.findall(r"(.*)\n```mermaid\n", text)
            self.assertGreaterEqual(len(fences), len(headings), f"{name}: fewer diagrams than headings")
            for before in re.findall(r"(?:^|\n)([^\n]*)\n(?:\n)?```mermaid", text):
                self.assertTrue(before.startswith("**Diagram: ") or before == "", f"{name}: missing caption before a diagram")
            for caption in re.findall(r"^\*\*Diagram: .+\*\*$", text, re.M):
                self.assertTrue(caption)


if __name__ == "__main__":
    unittest.main()
