#!/usr/bin/env python3
"""Copy the complete runnable starter into a new directory; never overwrite a project."""
import argparse
from pathlib import Path
import shutil
import sys


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--destination', required=True)
    args = parser.parse_args()
    skill = Path(__file__).resolve().parent.parent
    destination = Path(args.destination).expanduser().absolute()
    if destination.exists() or destination.is_symlink():
        parser.error('Destination must not exist. Choose a new folder; existing projects are never overwritten.')
    destination = destination.resolve()
    if skill == destination or skill in destination.parents:
        parser.error('Generate outside the skill package.')
    source = skill / 'assets' / 'template'
    if not (source / 'place.json').is_file():
        parser.error('Template is missing. Copy the entire skill folder, not just SKILL.md.')
    try:
        shutil.copytree(source, destination)
        shutil.copy2(skill / 'LICENSE', destination / 'LICENSE')
        shutil.copy2(skill / 'NOTICE.md', destination / 'NOTICE.md')
    except OSError as error:
        print(f'Generation failed: {error}', file=sys.stderr)
        return 1
    print(f'Created: {destination}')
    print('This is a fictional example, not a generated real city. Replace place.json and scene images using the skill workflow.')
    print('Run in that folder: pnpm run check; pnpm test; pnpm dev')
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
