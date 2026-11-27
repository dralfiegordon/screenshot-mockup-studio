#!/usr/bin/env python3
"""Build the self-contained mockup studio. Python standard library only."""
from pathlib import Path
import argparse
ROOT = Path(__file__).resolve().parents[1]
def build(source=ROOT/'src', output=ROOT/'index.html'):
    source, output = Path(source), Path(output)
    text = (source/'shell.html').read_text(encoding='utf-8')
    for marker, name, end in [('/*__STYLE__*/','styles.css','</style'),('/*__RENDERER__*/','renderer.js','</script'),('/*__APP__*/','app.js','</script')]:
        if text.count(marker) != 1:
            raise ValueError('Missing or repeated bundle marker: '+marker)
        content = (source/name).read_text(encoding='utf-8')
        if end in content.lower():
            raise ValueError('Unsafe closing tag in '+name)
        text = text.replace(marker, content)
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(text, encoding='utf-8')
    return output
if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--out', type=Path, default=ROOT/'index.html')
    print(build(output=parser.parse_args().out))
