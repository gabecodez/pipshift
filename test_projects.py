"""Exercise project grouping and conference capacity."""
from pathlib import Path
import tempfile
import unittest

import projects
from office import environment, Office


class Projects(unittest.TestCase):
    def test_sections_with_overflow_and_named_meetings(self):
        rows = [dict(id=k, project=project, state="active") for k, project in
                zip("abcdef", ("One", "Two", "One", "Three", "Two", "One"))]
        rows.extend(dict(id=str(i), parentId="b", state="active") for i in range(5))
        seats, rooms = projects.seating(rows)
        self.assertEqual(seats, dict(a=1, c=2, f=3, b=5, e=6, d=9))
        self.assertEqual(rooms, list("abcde"))
        scene = environment(rows, "2", {"conference": True, "extraRooms": True})
        self.assertEqual(scene["yourDesk"], 5)
        self.assertEqual(scene["cubicles"]["total"], 10)
        self.assertEqual(len(scene["conferenceRooms"]), 5)
        office = Office()
        office.configure({"conference": True, "extraRooms": True})
        result = office.act(dict(id="d", action="meet", invite=["b"]), rows)
        self.assertEqual(result[1]["venue"], "e")
        office.act(dict(id="a", action="project", project="Three"), rows)
        self.assertEqual(office.view(rows)[0]["project"], "Three")
        office.act(dict(id="a", action="project", project=""), rows)
        self.assertEqual(office.view(rows)[0]["project"], "One")

    def test_worktrees_use_nearest_root_and_keep_paths_private(self):
        with tempfile.TemporaryDirectory() as tmp:
            first, second = [Path(tmp) / key / "app" for key in "ab"]
            for folder in [first, second]:
                (folder / "src").mkdir(parents=True)
                (folder / ".git").touch()
            group = projects.detected(str(first / "src"))
            self.assertEqual(group, projects.detected(str(first)))
            self.assertNotEqual(group, projects.detected(str(second)))
            self.assertNotIn(tmp, str(group))
            self.assertEqual(group["project"], "app")
            self.assertFalse(projects.detected(None))
