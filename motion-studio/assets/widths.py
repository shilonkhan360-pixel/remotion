"""Optional offline shaping test using uharfbuzz. No renderer dependency."""
import json
from pathlib import Path
import uharfbuzz as hb


def measure(font, text):
    buffer = hb.Buffer()
    buffer.add_str(text)
    buffer.guess_segment_properties()
    hb.shape(font, buffer)
    assert all(g.codepoint for g in buffer.glyph_infos), text
    return sum(g.x_advance for g in buffer.glyph_positions), len(buffer.glyph_infos)


root = Path(__file__).parent
for key, row in json.loads((root / 'fonts.json').read_text()).items():
    font = hb.Font(hb.Face((root / 'public' / row['file']).read_bytes()))
    for weight in set(row['weights']):
        font.set_variations({'wght': weight})
        assert measure(font, 'Daily motion')[0] > 0, key
        assert measure(font, 'WWW')[0] > measure(font, 'iii')[0], key
        if row['bengali']:
            assert measure(font, 'বাংলা অক্ষর')[0] > 0
            assert measure(font, 'ক্ষ')[1] == 1, key
print('Width and shaping tests passed')
