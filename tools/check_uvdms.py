"""Compare movable URDF joints locally. Do not load meshes or resolve packages."""
import argparse
from pathlib import Path
import xml.etree.ElementTree as ET

REFERENCE = Path(__file__).resolve().parents[1] / "assets/uvdms/urdf/uvdms.urdf"


def joints(path):
    result = {}
    for joint in ET.parse(path).findall("joint"):
        if joint.get("type") == "fixed":
            continue
        name = joint.get("name")
        if not name or name in result:
            raise ValueError("Missing or duplicate movable joint name")
        fields = {"type": joint.get("type")}
        for tag in ("parent", "child", "axis", "origin", "limit", "mimic"):
            elements = joint.findall(tag)
            if len(elements) > 1:
                raise ValueError("Duplicate joint field")
            if elements:
                fields[tag] = {
                    key: value if key in ("link", "joint") else tuple(map(float, value.split()))
                    for key, value in elements[0].attrib.items()
                }
        result[name] = fields
    return result


def check(path):
    reference, candidate = joints(REFERENCE), joints(path)
    if not reference or reference.keys() != candidate.keys():
        raise ValueError("Movable joint names differ")
    for name, fields in reference.items():
        for key in fields.keys() | candidate[name].keys():
            if fields.get(key) != candidate[name].get(key):
                raise ValueError(f"{name}: different {key}")
    return len(reference)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("urdf", type=Path)
    args = parser.parse_args()
    try:
        print(check(args.urdf), "movable joints match")
    except (ValueError, ET.ParseError, OSError) as error:
        parser.error(str(error))
