"""Create original vector animation media, not a browser/UI rendering test.

Requires ffmpeg with librsvg and libx264. No network or downloaded imagery.
Clinical source: NHS How to keep your teeth clean, accessed 28 November 2026.
"""
from pathlib import Path
import base64
import json
import math
import subprocess
import tempfile

BASE = Path(__file__).resolve().parent
TOOTH = 'M50 17C29 1 4 8 6 34C8 57 21 73 22 96C23 115 27 135 35 135C43 135 40 91 52 90C64 89 61 135 70 135C79 135 83 115 84 96C85 74 96 58 99 35C102 8 77 0 57 16C54 18 53 19 50 17Z'
TRANSCRIPT = [
    {'start': 0, 'end': 6, 'text': 'Brush with fluoride toothpaste.'},
    {'start': 6, 'end': 12, 'text': 'Spit out leftover toothpaste.'},
    {'start': 12, 'end': 18, 'text': 'Let fluoride stay. Skip the water rinse.'}
]
VTT = 'WEBVTT\n\n00:00.000 --> 00:06.000\nBrush with fluoride toothpaste.\n\n00:06.000 --> 00:12.000\nSpit out leftover toothpaste.\n\n00:12.000 --> 00:18.000\nLet fluoride stay. Skip the water rinse.\n'


def frame(t):
    stage = min(2, int(t // 6))
    caption = TRANSCRIPT[stage]['text']
    headline = ['A little brushing wisdom', 'Keep the helpful part', 'Let fluoride stay'][stage]
    wobble = math.sin(t * 2.2) * 4
    bubbles = ''.join(
        f'<circle cx="{240 + (i % 3) * 73}" cy="{210 - ((t * 18 + i * 41) % 140):.2f}" r="{4+i%3}" fill="white" stroke="#2458F6" stroke-width="2" opacity="0.65"/>'
        for i in range(5)
    )
    art = f'<g transform="translate(257 66) scale(1.1)"><path d="{TOOTH}" fill="white" stroke="#111E35" stroke-width="3" stroke-linejoin="round"/><path d="M38 26Q51 34 65 25" fill="none" stroke="#111E35" stroke-width="3" stroke-linecap="round"/></g>'
    if stage == 0:
        art += f'<g transform="translate({388+wobble:.2f} 70) rotate(24)"><rect x="9" y="40" width="17" height="103" rx="8" fill="#2458F6" stroke="#111E35" stroke-width="3"/><rect x="0" y="9" width="35" height="47" rx="11" fill="white" stroke="#111E35" stroke-width="3"/><path d="M8 20V42M17 20V42M26 20V42" fill="none" stroke="#111E35" stroke-width="2.5"/><path d="M3 13Q4 3 16 5Q22 8 28 1Q35 5 31 13Z" fill="white" stroke="#111E35" stroke-width="2.5"/></g>'
    else:
        # F markers schematically represent fluoride remaining; not a measured amount.
        for i, (x, y) in enumerate([(280, 119), (317, 98), (341, 137)]):
            dy = math.sin(t * 2 + i) * 2.5
            art += f'<g transform="translate({x} {y+dy:.2f})"><circle r="13" fill="#FFD84D" stroke="#111E35" stroke-width="2"/><text x="0" y="5" text-anchor="middle" fill="#111E35" font-size="14" font-weight="bold">F</text></g>'
        if stage == 1:
            shift = (t - 6) % 2.4
            art += '<g transform="translate(398 148)"><path d="M-32 0H32Q28 44 0 44Q-28 44-32 0Z" fill="white" stroke="#111E35" stroke-width="3"/><path d="M-22 45H22" stroke="#111E35" stroke-width="3" stroke-linecap="round"/></g>'
            for i in range(3):
                d = (shift + i * .4) % 2.4 / 2.4
                art += f'<circle cx="{354 + d*44:.2f}" cy="{106+d*d*40:.2f}" r="{4-i*.6}" fill="#EDF2FF" stroke="#2458F6" stroke-width="1.5" opacity="{1-d:.2f}"/>'
        else:
            art += '<g transform="translate(176 133)"><path d="M0 0H43L38 61Q21 67 5 61Z" fill="white" stroke="#111E35" stroke-width="3"/><path d="M4 22Q12 16 24 22T39 22L35 56Q21 61 8 56Z" fill="#2458F640"/></g>'
    progress = ''.join(f'<rect x="{283+i*28}" y="247" width="20" height="5" rx="2.5" fill="{"#2458F6" if i<=stage else "#DCE4F1"}"/>' for i in range(3))
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360">
<rect width="640" height="360" fill="#F5F8FF"/>
<g font-family="DejaVu Sans, sans-serif">
<text x="28" y="30" fill="#2458F6" font-size="12" font-weight="bold" letter-spacing="1.5">SMILE LAB</text>
<text x="612" y="30" fill="#59677F" font-size="11" text-anchor="end">ILLUSTRATED DEMO</text>
<ellipse cx="320" cy="227" rx="139" ry="9" fill="#DCE4F1"/>
<circle cx="320" cy="134" r="101" fill="#EDF2FF"/>
{bubbles}{art}{progress}
<text x="320" y="285" fill="#2458F6" font-size="15" text-anchor="middle" font-weight="bold">{headline}</text>
<text x="320" y="319" fill="#111E35" font-size="22" text-anchor="middle">{caption}</text>
</g></svg>'''


if __name__ == '__main__':
    with tempfile.TemporaryDirectory(prefix='smile-original-vector-film-') as tmp:
        frames = Path(tmp)
        for index in range(18 * 12):
            (frames / f'frame-{index:03}.svg').write_text(frame(index / 12))
        subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-framerate', '12',
                        '-i', str(frames / 'frame-%03d.svg'), '-an', '-c:v', 'libx264',
                        '-preset', 'slow', '-crf', '27', '-pix_fmt', 'yuv420p', '-movflags', '+faststart',
                        str(BASE / 'demo-video.mp4')], check=True)
    (BASE / 'demo-video.vtt').write_text(VTT)
    payload = {
        'src': 'data:video/mp4;base64,' + base64.b64encode((BASE / 'demo-video.mp4').read_bytes()).decode(),
        'captions': 'data:text/vtt;base64,' + base64.b64encode(VTT.encode()).decode(),
        'duration': 18, 'checkpoint': 6, 'transcript': TRANSCRIPT,
        'label': 'Original illustrated demo. No doctor footage or endorsement is represented.',
        'source': 'https://www.nhs.uk/live-well/healthy-teeth-and-gums/how-to-keep-your-teeth-clean/'
    }
    (BASE / 'demo-video-data.js').write_text('Lab.demoVideo = Object.freeze(' + json.dumps(payload, ensure_ascii=False) + ');\n')
    assert len(payload['src']) < 500_000, 'Keep demo payload compact for the inline collection.'
    print(json.dumps({'video_bytes': (BASE / 'demo-video.mp4').stat().st_size,
                      'payload_bytes': (BASE / 'demo-video-data.js').stat().st_size,
                      'duration_seconds': 18, 'caption_cues': len(TRANSCRIPT)}))
