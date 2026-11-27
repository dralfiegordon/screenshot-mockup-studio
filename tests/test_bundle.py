from pathlib import Path
import importlib.util
import tempfile
import unittest
from html.parser import HTMLParser
ROOT=Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('builder',ROOT/'scripts/build.py')
builder=importlib.util.module_from_spec(spec)
spec.loader.exec_module(builder)
class Document(HTMLParser):
    def __init__(self,text):
        super().__init__();self.ids=[];self.resources=[];self.feed(text)
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if 'id' in a:self.ids.append(a['id'])
        if 'src' in a:self.resources.append(a['src'])
        if tag=='link' and a.get('rel')=='stylesheet':self.resources.append(a['href'])
class BundleTests(unittest.TestCase):
    def test_reproducible_output(self):
        with tempfile.TemporaryDirectory() as d:
            p=builder.build(output=Path(d)/'index.html')
            self.assertEqual(p.read_bytes(),(ROOT/'index.html').read_bytes())
    def test_standalone_structure(self):
        text=(ROOT/'index.html').read_text();doc=Document(text)
        self.assertEqual(len(doc.ids),len(set(doc.ids)))
        self.assertEqual(doc.resources,[])
        self.assertIn("connect-src 'none'",text)
        self.assertNotIn('@import',(ROOT/'src/styles.css').read_text())
if __name__=='__main__':unittest.main()
