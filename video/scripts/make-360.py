#!/usr/bin/env python3
"""CyreneFilm90 v2 · 360px 对照页与联系表。
用法:
  python3 scripts/make-360.py            # 关键帧 360px 对照页（原尺寸+360px 双列）
  python3 scripts/make-360.py --sheet    # 16 镜联系表（v2 关键帧）
输出:
  renders/film90-v2-360-compare.png   关键帧对照页
  renders/film90-v2-contact-sheet.png 16 镜联系表
  renders/film90-v2-covers-360.png    两张封面 360px 对照
"""
import os
import sys

from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
VIDEO = os.path.abspath(os.path.join(HERE, ".."))
REPO = os.path.abspath(os.path.join(VIDEO, ".."))
RENDERS = os.path.abspath(os.path.join(REPO, "renders"))
STILLS = os.path.join(RENDERS, "film90-v2-mp4frames")
STILLS_REVIEW = os.path.join(RENDERS, "film90-v2-mp4frames")
DFONT = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"

# 复核报告 9 组同帧 + v2 重点帧。
KEY_FRAMES = [
    (674, "f0674 登记（发送者+回复）"),
    (950, "f0950 确认（M9+星点）"),
    (1310, "f1310 查询返回（A17#42）"),
    (1510, "f1510 来源连线"),
    (1840, "f1840 接入链路（三层）"),
    (2115, "f2115 双轨预告"),
    (2420, "f2420 委托回传（清单结果）"),
    (2594, "f2594 片尾提问（无网址）"),
    (2699, "f2699 最后帧（组合标+网址）"),
]

MIDS = [59, 179, 329, 509, 674, 824, 974, 1099, 1319, 1499, 1679, 1859, 2039, 2219, 2399, 2594]


def compare_page():
    """关键帧对照页：每行 = 原尺寸缩略 + 360px 宽 + 说明。"""
    row_h = 200
    w = 1920
    h = row_h * len(KEY_FRAMES) + 60
    sheet = Image.new("RGB", (w, h), "#070D22")
    d = ImageDraw.Draw(sheet)
    dfont = ImageFont.truetype(DFONT, 24)
    d.text((20, 12), "CyreneFilm90 v2 关键帧 · 原尺寸缩放 + 360px 宽对照", font=dfont, fill="#A9CDFF")
    y = 50
    for fr, label in KEY_FRAMES:
        p = os.path.join(STILLS_REVIEW, f"review_f{fr:04d}.png")
        if not os.path.exists(p):
            d.text((20, y + 80), f"missing {p}", font=dfont, fill="#FFB9D9")
            y += row_h
            continue
        im = Image.open(p).convert("RGB")
        # 原尺寸缩放（800px 宽）
        full = im.resize((800, 450))
        full = full.resize((int(800 * row_h / 450), row_h))
        # 360px 宽
        small = im.resize((360, 203))
        sheet.paste(full, (20, y))
        sheet.paste(small, (20 + full.width + 30, y))
        d.text((20 + full.width + 410, y + 80), f"{label}  (f{fr})", font=dfont, fill="#F8F6FF")
        y += row_h
    out = os.path.join(RENDERS, "film90-v2-360-compare.png")
    sheet.save(out)
    print("360 compare ->", out)


def contact_sheet():
    cw, ch = 480, 270
    sheet = Image.new("RGB", (cw * 4, ch * 4 + 40), "#070D22")
    d = ImageDraw.Draw(sheet)
    dfont = ImageFont.truetype(DFONT, 22)
    for i, fr in enumerate(MIDS):
        p = os.path.join(STILLS_REVIEW, f"review_f{fr:04d}.png")
        if not os.path.exists(p):
            print(f"missing {p}")
            continue
        im = Image.open(p).convert("RGB").resize((cw, ch))
        col, row = i % 4, i // 4
        sheet.paste(im, (col * cw, row * ch))
        d.text((col * cw + 10, row * ch + ch + 6), f"shot {i+1:02d}  f{fr:04d}",
               font=dfont, fill="#A9CDFF")
    out = os.path.join(RENDERS, "film90-v2-contact-sheet.png")
    sheet.save(out)
    print("contact sheet ->", out)


def covers_360():
    """两张封面 360px 对照。"""
    a = Image.open(os.path.join(RENDERS, "film90-v2-cover-a.png")).convert("RGB")
    b = Image.open(os.path.join(RENDERS, "film90-v2-cover-b.png")).convert("RGB")
    sa = a.resize((360, 203))
    sb = b.resize((360, 203))
    sheet = Image.new("RGB", (360 * 2 + 60, 203 + 80), "#070D22")
    sheet.paste(sa, (20, 20))
    sheet.paste(sb, (400, 20))
    d = ImageDraw.Draw(sheet)
    dfont = ImageFont.truetype(DFONT, 22)
    d.text((20, 240), "封面 A · 突出问题（360px）", font=dfont, fill="#F8F6FF")
    d.text((400, 240), "封面 B · 突出找回结果（360px）", font=dfont, fill="#F8F6FF")
    out = os.path.join(RENDERS, "film90-v2-covers-360.png")
    sheet.save(out)
    print("covers 360 ->", out)


if __name__ == "__main__":
    if "--sheet" in sys.argv:
        contact_sheet()
    elif "--covers" in sys.argv:
        covers_360()
    else:
        compare_page()
        covers_360()