import tempfile
from pathlib import Path
import unittest
import xml.etree.ElementTree as ET

from check_uvdms import REFERENCE, check


class JointTest(unittest.TestCase):
    def test_compatibility(self):
        self.assertEqual(check(REFERENCE), 20)
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / "test.urdf"
            tree = ET.parse(REFERENCE)
            tree.find(".//mesh").set("filename", "missing.stl")
            tree.write(path)
            self.assertEqual(check(path), 20)
            for tag, attr in (("axis", "xyz"), ("mimic", "multiplier"), ("limit", "lower")):
                tree = ET.parse(REFERENCE)
                tree.find("joint/" + tag).set(attr, "999")
                tree.write(path)
                with self.assertRaises(ValueError):
                    check(path)
