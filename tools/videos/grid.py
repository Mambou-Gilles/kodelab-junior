import sys
from PIL import Image
paths, out = sys.argv[2:], sys.argv[1]
ims = [Image.open(p).resize((960, 540)) for p in paths]
g = Image.new('RGB', (1920, 540 * ((len(ims) + 1) // 2)))
for i, im in enumerate(ims): g.paste(im, ((i % 2) * 960, (i // 2) * 540))
g.save(out)
