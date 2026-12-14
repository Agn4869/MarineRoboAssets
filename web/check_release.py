"""Check the actual publish tree, including files left by previous builds."""
import json
import sys
from pathlib import Path

approved = {
    'usv', 'ship', 'collision', 'survey', 'uvdms',
    'newton', 'jaw', 'x500', 'prop0', 'prop2',
}
static = {
    'index.html', 'mark.svg', 'style.css', 'viewer.js', 'models.json',
    '.nojekyll', 'three-license.txt', 'viewer-license.txt',
    'X500.txt', 'BlueSim.txt', 'newton-source.zip',
}


def check(root):
    models = json.loads((root / 'models.json').read_text())
    if {m['id'] for m in models} != approved or len(models) != len(approved):
        raise ValueError('Model catalog differs from approved set')
    expected = static | {f'{x}.glb' for x in approved} | {f'thumbs/{x}.webp' for x in approved}
    paths = [p for p in root.rglob('*') if p.relative_to(root).parts[0] != '.git']
    if any(p.is_symlink() for p in paths):
        raise ValueError('Unexpected symbolic link in release')
    actual = {p.relative_to(root).as_posix() for p in paths if p.is_file()}
    if actual != expected:
        raise ValueError('Unexpected or missing release files: '+str(sorted(actual ^ expected)))
    for m in models:
        file = root / (m['id']+'.glb')
        if file.stat().st_size != m['size'] or file.read_bytes()[:4] != b'glTF':
            raise ValueError('Invalid preview: '+m['id'])
    print(f'Checked {len(models)} models and {len(actual)} release files')


if __name__ == '__main__':
    check(Path(sys.argv[1] if len(sys.argv)>1 else 'dist'))
