"""Make phone-size copies of the portfolio photos: media/X.jpg -> media/sm/X.jpg (1080 px wide).
Run after adding photos:  python3 tools/make-small.py"""
import glob, os
from PIL import Image
for f in sorted(glob.glob('media/*.jpg')):
    out = os.path.join('media/sm', os.path.basename(f))
    if os.path.exists(out) and os.path.getmtime(out) >= os.path.getmtime(f):
        continue
    im = Image.open(f).convert('RGB')
    if im.width > 1080:
        im = im.resize((1080, round(im.height * 1080 / im.width)), Image.LANCZOS)
    im.save(out, quality=80, optimize=True, progressive=True)
    print(out)
