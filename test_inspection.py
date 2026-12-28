import json
import os
from pathlib import Path
import sqlite3
import tempfile
from unittest import TestCase

import inspection


class InspectionTests(TestCase):
    def test_context_reports_current_window_and_handles_compaction(self):
        sample = {"type": "event_msg", "payload": {"type": "token_count", "info": {
            "model_context_window": 100, "last_token_usage": {"total_tokens": 23},
            "total_token_usage": {"total_tokens": 600}}}}
        lines = [json.dumps(sample).encode()]
        self.assertEqual(inspection.transcript_context(lines), {"used": 23, "limit": 100})
        self.assertIsNone(inspection.transcript_context(lines + [b'{"type":"compacted"}']))
        self.assertIsNone(inspection.context(True, 100))
        self.assertIsNone(inspection.context(1, 0))

    def test_orca_only_extracts_numeric_counts(self):
        db = sqlite3.connect(":memory:")
        self.addCleanup(db.close)
        db.execute("CREATE TABLE journal_items(session_id,epoch,hidden,turn_marker,ordinal,payload_json)")
        data = {"body": {"contextUsage": {"used": {"usedTokens": 12, "windowTokens": 50, "categories": ["private"]}}}}
        db.execute("INSERT INTO journal_items VALUES (1,1,0,1,4,?)", (json.dumps(data),))
        self.assertEqual(inspection.orca_context(db, 1, 1), {"used": 12, "limit": 50})
        self.assertIsNone(inspection.orca_context(db, 1, 2))

    def test_only_listed_regular_desk_files_are_previewed(self):
        with tempfile.TemporaryDirectory() as folder:
            parent = Path(folder)
            root = parent / "desk"
            (root / "src").mkdir(parents=True)
            (root / "src/a.ts").write_text("x" * 50000)
            (root / ".key.txt").write_text("hidden")
            (root / "bad.txt").write_bytes(b"\x00")
            (parent / "private.txt").write_text("other")
            if os.name != "nt":
                (root / "alias.txt").symlink_to(parent / "private.txt")
                (root / "external").symlink_to(parent)
                os.link(parent / "private.txt", root / "hard.txt")
            files = inspection.preview_files(root)[1]["files"]
            self.assertEqual([f["name"] for f in files], ["bad.txt", "src/a.ts"])
            for name in ("../private.txt", ".key.txt", "alias.txt", "hard.txt", "external/private.txt", str(parent / "private.txt")):
                self.assertEqual(inspection.preview_files(root, name)[0], 404)
            self.assertEqual(inspection.preview_files(root, "bad.txt")[0], 415)
            result = inspection.preview_files(root, "src/a.ts")[1]
            self.assertTrue(result["truncated"])
            self.assertEqual(len(result["text"]), inspection.LIMIT)

    def test_remote_files_are_bounded_plain_text(self):
        self.assertEqual(inspection.shared_files([dict(name="status", text="OK", path="ignored")]),
                         [{"name": "status", "text": "OK"}])
        for value in ("oops", [{}], [dict(name="a", text=5)], [dict(name="a")] * 25):
            with self.assertRaises(ValueError):
                inspection.shared_files(value)
