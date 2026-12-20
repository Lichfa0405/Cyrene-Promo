#!/usr/bin/env python3
"""封面与联系表生成。
用法:
  python3 scripts/make-covers.py            # 需要 renders/_tmp-cover-base-{a,b}.png
  python3 scripts/make-covers.py --sheet    # 16 镜联系表（renders/film90-stills 中间帧）
输出: renders/film90-cover-a.png, film90-cover-b.png, film90-contact-sheet.png
"""
import glob
import os
import sys

from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
VIDEO = os.path.abspath(os.path.join(HERE, ".."))
REPO = os.path.abspath(os.path.join(VIDEO, ".."))
RENDERS = os.path.abspath(os.path.join(REPO, "renders"))
MERGED = os.path.join(REPO, "_tmp", "fonts", "cover-sans-merged.ttf")

COLORS = {
    "night": (7, 13, 34),
    "text": (248, 246, 255),
    "ice": (169, 205, 255),
    "memory": (255, 185, 217),
}


def font(size):
    return ImageFont.truetype(MERGED, size)


def scrim(draw, box, alpha=110):
    """半透明深色衬底，保证标题可读。"""
    overlay = Image.new("RGBA", (1920, 1080), (0, 0, 0, 0))
    od = ImageDraw.Draw(overlay)
    od.rounded_rectangle(box, radius=28, fill=(7, 13, 34, alpha))
    return overlay


def make_cover(base_path, out_path, title, sub="Cyrene Mind"):
    im = Image.open(base_path).convert("RGBA")
    assert im.size == (1920, 1080), im.size
    # 标题区：上方居中，字号 96（任务书标题 72–88px 为成片内标题；封面可放大）
    tfont = font(104)
    sfont = font(44)
    # measure
    tmp = Image.new("RGBA", (10, 10))
    td = ImageDraw.Draw(tmp)
    tb = td.textbbox((0, 0), title, font=tfont)
    tw, th = tb[2] - tb[0], tb[3] - tb[1]
    sb = td.textbbox((0, 0), sub, font=sfont)
    sw = sb[2] - sb[0]
    x = (1920 - tw) // 2 - tb[0]
    y = 96 - tb[1]
    pad = 40
    box = (x - pad, y - pad, x + tw + pad, y + th + 70 + (sb[3] - sb[1]) + pad)
    im = Image.alpha_composite(im, scrim(ImageDraw.Draw(im), box))
    d = ImageDraw.Draw(im)
    d.text((x, y), title, font=tfont, fill=COLORS["text"])
    sx = (1920 - sw) // 2 - sb[0]
    sy = y + th + 56 - sb[1]
    d.text((sx, sy), sub, font=sfont, fill=COLORS["ice"])
    im.convert("RGB").save(out_path)
    print("cover ->", out_path)


def main():
    if "--sheet" in sys.argv:
        mids = [59, 179, 329, 509, 674, 824, 974, 1139, 1319, 1499,
                1679, 1859, 2039, 2219, 2399, 2594]
        cw, ch = 480, 270
        sheet = Image.new("RGB", (cw * 4, ch * 4 + 40), COLORS["night"])
        d = ImageDraw.Draw(sheet)
        dfont = ImageFont.truetype(
            "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 22)
        for i, fr in enumerate(mids):
            p = os.path.join(RENDERS, "film90-stills", f"f{fr:04d}.png")
            im = Image.open(p).convert("RGB").resize((cw, ch))
            col, row = i % 4, i // 4
            sheet.paste(im, (col * cw, row * ch))
            d.text((col * cw + 10, row * ch + ch + 6),
                   f"shot {i+1:02d}  f{fr:04d}", font=dfont, fill=COLORS["ice"])
        out = os.path.join(RENDERS, "film90-contact-sheet.png")
        sheet.save(out)
        print("contact sheet ->", out)
        return

    for name, title in [("a", "换个窗口，她还记得吗？"),
                        ("b", "重启之后，约定还在")]:
        base = os.path.join(RENDERS, f"_tmp-cover-base-{name}.png")
        if not os.path.exists(base):
            print(f"missing base {base}; run node scripts/film-covers.mjs first")
            sys.exit(1)
        make_cover(base, os.path.join(RENDERS, f"film90-cover-{name}.png"), title)


if __name__ == "__main__":
    main()