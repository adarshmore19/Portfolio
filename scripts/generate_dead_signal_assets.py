#!/usr/bin/env python3
"""
Deterministic pixel-art PNG & Tiled v1.10 JSON map generator for:
Dead Signal: The Last Transmission.

Uses only Python stdlib (zlib, struct, json, math, os) to emit nearest-neighbor
lossless RGBA PNG sprite sheets, a 960x540 isometric diorama preview, and
Tiled-compatible isometric maps into public/games/dead-signal/.
"""

import json
import math
import os
import struct
import zlib

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(ROOT, "public", "games", "dead-signal")

# The Lows color palette (GDD §8.3)
C_VOID = (0, 0, 0, 0)
C_SHADOW = (10, 14, 20, 255)
C_SHADOW_SOFT = (10, 14, 20, 115)
C_GROUND_DARK = (28, 32, 38, 255)
C_GROUND_MID = (38, 44, 52, 255)
C_GROUND_LIGHT = (50, 58, 68, 255)
C_WOOD_DARK = (54, 42, 34, 255)
C_WOOD_MID = (72, 56, 45, 255)
C_WOOD_LIGHT = (90, 70, 56, 255)
C_WALL_DARK = (38, 49, 60, 255)
C_WALL_MID = (56, 72, 87, 255)
C_WALL_LIGHT = (74, 92, 110, 255)
C_STEEL_DARK = (32, 41, 50, 255)
C_STEEL_MID = (48, 61, 74, 255)
C_STEEL_LIGHT = (68, 86, 102, 255)
C_AMBER_DIM = (158, 106, 48, 255)
C_AMBER = (217, 155, 78, 255)
C_AMBER_BRIGHT = (242, 194, 118, 255)
C_CYAN_DIM = (62, 118, 134, 255)
C_CYAN = (110, 196, 216, 255)
C_CYAN_BRIGHT = (176, 226, 238, 255)
C_VEG_DARK = (34, 52, 42, 255)
C_VEG_MID = (46, 68, 55, 255)
C_VEG_LIGHT = (60, 86, 70, 255)
C_RUG_DARK = (64, 44, 42, 255)
C_RUG_MID = (86, 58, 54, 255)
C_SKIN = (214, 180, 150, 255)
C_SKIN_SHADE = (178, 144, 116, 255)
C_HAIR = (22, 27, 34, 255)
C_COAT = (45, 62, 78, 255)
C_COAT_SHADE = (31, 44, 56, 255)
C_PANTS = (24, 30, 38, 255)
C_SCARF_MIRA = (158, 104, 70, 255)


class Canvas:
    def __init__(self, w: int, h: int, fill=C_VOID):
        self.w = w
        self.h = h
        self.buf = bytearray(fill * (w * h))

    def set_px(self, x: int, y: int, col):
        if 0 <= x < self.w and 0 <= y < self.h:
            a = col[3]
            if a == 0:
                return
            idx = (y * self.w + x) * 4
            if a == 255:
                self.buf[idx:idx + 4] = bytes(col)
            else:
                inv = 255 - a
                r = (col[0] * a + self.buf[idx] * inv) // 255
                g = (col[1] * a + self.buf[idx + 1] * inv) // 255
                b = (col[2] * a + self.buf[idx + 2] * inv) // 255
                na = min(255, a + (self.buf[idx + 3] * inv) // 255)
                self.buf[idx:idx + 4] = bytes((r, g, b, na))

    def rect(self, x: int, y: int, w: int, h: int, col):
        for py in range(y, y + h):
            for px in range(x, x + w):
                self.set_px(px, py, col)

    def blit(self, src: "Canvas", dx: int, dy: int, sx=0, sy=0, sw=None, sh=None):
        sw = src.w if sw is None else sw
        sh = src.h if sh is None else sh
        for py in range(sh):
            for px in range(sw):
                s_idx = ((sy + py) * src.w + (sx + px)) * 4
                a = src.buf[s_idx + 3]
                if a:
                    col = (src.buf[s_idx], src.buf[s_idx + 1], src.buf[s_idx + 2], a)
                    self.set_px(dx + px, dy + py, col)

    def save_png(self, path: str):
        os.makedirs(os.path.dirname(path), exist_ok=True)
        raw = bytearray()
        stride = self.w * 4
        for y in range(self.h):
            raw.append(0)  # filter type 0
            raw.extend(self.buf[y * stride:(y + 1) * stride])

        def chunk(tag: bytes, data: bytes) -> bytes:
            return struct.pack(">I", len(data)) + tag + data + struct.pack(">I", zlib.crc32(tag + data) & 0xFFFFFFFF)

        ihdr = struct.pack(">IIBBBBB", self.w, self.h, 8, 6, 0, 0, 0)
        png = b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", ihdr) + chunk(b"IDAT", zlib.compress(bytes(raw), 9)) + chunk(b"IEND", b"")
        with open(path, "wb") as f:
            f.write(png)


def hash_noise(x: int, y: int, seed: int = 13) -> int:
    v = (x * 374761393 + y * 668265263 + seed * 1442695041) & 0xFFFFFFFF
    v = (v ^ (v >> 13)) * 1274126177 & 0xFFFFFFFF
    return (v ^ (v >> 16)) & 0xFF


def draw_iso_diamond(c: Canvas, ox: int, oy: int, col_fn):
    """Draw 64x32 isometric diamond with top-left bounding box (ox, oy)."""
    for py in range(32):
        dy = py - 15.5
        for px in range(64):
            dx = px - 31.5
            if abs(dx) / 31.5 + abs(dy) / 15.5 <= 1.0:
                is_edge = abs(dx) / 31.5 + abs(dy) / 15.5 > 0.93
                c.set_px(ox + px, oy + py, col_fn(px, py, is_edge))


def draw_iso_box(c: Canvas, ox: int, oy: int, height: int, top_col, left_col, right_col,
                 inset: int = 2, outline=C_SHADOW, detail_fn=None):
    """Draw a 2.5D extruded isometric block inside a 64x96 cell anchored at bottom (oy + 96)."""
    base_y = oy + 64  # top of the bottom 64x32 diamond
    top_y = base_y - height
    half_w = 31 - inset
    half_h = 15 - inset // 2

    # Top face
    for py in range(-half_h, half_h + 1):
        for px in range(-half_w, half_w + 1):
            if abs(px) / max(1, half_w) + abs(py) / max(1, half_h) <= 1.0:
                sx = ox + 32 + px
                sy = top_y + 16 + py
                edge = abs(px) / max(1, half_w) + abs(py) / max(1, half_h) > 0.9
                c.set_px(sx, sy, outline if edge else top_col)

    # Left & Right vertical faces
    for px in range(-half_w, half_w + 1):
        # Bottom edge y offset for this x column along the front V
        y_off = int(round((1.0 - abs(px) / max(1, half_w)) * half_h))
        sx = ox + 32 + px
        col = left_col if px < 0 else right_col
        is_side_border = abs(px) >= half_w - 1 or px == 0
        for h in range(height):
            sy = top_y + 16 + y_off + h
            if is_side_border or h == 0 or h == height - 1:
                c.set_px(sx, sy, outline if (h == height - 1 or abs(px) >= half_w - 1) else col)
            else:
                shade = col
                if detail_fn:
                    override = detail_fn(px, h, height, px < 0)
                    if override is not None:
                        shade = override
                c.set_px(sx, sy, shade)


def build_tileset():
    # 8 cols x 3 rows of 64x96 = 512x288
    c = Canvas(512, 288)

    def cell(idx: int):
        i = idx - 1
        return (i % 8) * 64, (i // 8) * 96

    # 1: Wood planks
    ox, oy = cell(1)
    draw_iso_diamond(c, ox, oy + 64, lambda x, y, e: (
        C_WOOD_DARK if e or ((x + y * 2) % 12 == 0) else
        (C_WOOD_LIGHT if hash_noise(x, y, 1) > 190 else C_WOOD_MID)
    ))

    # 2: Cracked interior concrete
    ox, oy = cell(2)
    draw_iso_diamond(c, ox, oy + 64, lambda x, y, e: (
        C_GROUND_DARK if e or (x == 28 and 10 < y < 24) else
        (C_GROUND_LIGHT if hash_noise(x, y, 2) > 210 else C_GROUND_MID)
    ))

    # 3: Damp asphalt street
    ox, oy = cell(3)
    draw_iso_diamond(c, ox, oy + 64, lambda x, y, e: (
        C_SHADOW if e else
        ((46, 56, 68, 255) if hash_noise(x, y, 3) > 224 else (24, 28, 34, 255))
    ))

    # 4: Puddle-reflective stone slab
    ox, oy = cell(4)
    draw_iso_diamond(c, ox, oy + 64, lambda x, y, e: (
        C_GROUND_DARK if e else
        ((58, 84, 102, 255) if (22 < x < 44 and 11 < y < 22) else C_GROUND_MID)
    ))

    # 5: Industrial steel grating
    ox, oy = cell(5)
    draw_iso_diamond(c, ox, oy + 64, lambda x, y, e: (
        C_SHADOW if e else
        (C_STEEL_LIGHT if (x % 4 == 0 or y % 4 == 0) else C_STEEL_DARK)
    ))

    # 6: Dark desaturated vegetation / moss
    ox, oy = cell(6)
    draw_iso_diamond(c, ox, oy + 64, lambda x, y, e: (
        C_VEG_DARK if e else
        (C_VEG_LIGHT if hash_noise(x, y, 6) > 195 else C_VEG_MID)
    ))

    # 7: Woven rug (House living room)
    ox, oy = cell(7)
    draw_iso_diamond(c, ox, oy + 64, lambda x, y, e: (
        C_WOOD_DARK if e else
        (C_RUG_MID if (12 < x < 52 and 7 < y < 25) else C_WOOD_MID)
    ))
    draw_iso_diamond(c, ox, oy + 64, lambda x, y, e: (
        C_AMBER_DIM if (16 < x < 48 and 9 < y < 23 and (x + y) % 5 == 0) else C_VOID
    ))

    # 8: Threshold / transition pad
    ox, oy = cell(8)
    draw_iso_diamond(c, ox, oy + 64, lambda x, y, e: (
        C_CYAN_DIM if e else
        (C_AMBER if ((x // 4 + y // 2) % 2 == 0 and 12 < y < 20) else C_STEEL_MID)
    ))

    # 9: Blue-grey plaster wall
    ox, oy = cell(9)
    draw_iso_box(c, ox, oy, 46, C_WALL_LIGHT, C_WALL_MID, C_WALL_DARK, inset=1)

    # 10: Plaster wall with warm amber window (visible on both SW and SE faces)
    ox, oy = cell(10)
    def win_detail(px, h, total, is_left):
        if is_left and -20 <= px <= -4 and 12 <= h <= 30:
            if px in (-20, -4) or h in (12, 30) or px == -12:
                return C_SHADOW
            return C_AMBER_BRIGHT if h < 22 else C_AMBER
        if not is_left and 4 <= px <= 20 and 12 <= h <= 30:
            if px in (4, 20) or h in (12, 30) or px == 12:
                return C_SHADOW
            return C_AMBER_BRIGHT if h < 22 else C_AMBER
        return None
    draw_iso_box(c, ox, oy, 46, C_WALL_LIGHT, C_WALL_MID, C_WALL_DARK, inset=1, detail_fn=win_detail)

    # 11: Weathered concrete exterior wall
    ox, oy = cell(11)
    draw_iso_box(c, ox, oy, 50, C_GROUND_LIGHT, C_WALL_MID, C_GROUND_DARK, inset=1,
                 detail_fn=lambda px, h, t, l: C_SHADOW if (h % 14 == 0 and abs(px) > 4) else None)

    # 12: Industrial steel bulkhead wall
    ox, oy = cell(12)
    draw_iso_box(c, ox, oy, 50, C_STEEL_LIGHT, C_STEEL_MID, C_STEEL_DARK, inset=1,
                 detail_fn=lambda px, h, t, l: C_STEEL_LIGHT if (abs(px) % 8 == 0 and h % 10 == 4) else None)

    # 13: Locked door / wooden doorway
    ox, oy = cell(13)
    def door_detail(px, h, t, is_left):
        if is_left and -20 <= px <= -6 and h >= 10:
            return C_AMBER if (px == -9 and h == 26) else C_WOOD_MID
        return None
    draw_iso_box(c, ox, oy, 46, C_WALL_LIGHT, C_WALL_MID, C_WALL_DARK, inset=1, detail_fn=door_detail)

    # 14: Unlocked / open beacon threshold
    ox, oy = cell(14)
    draw_iso_diamond(c, ox, oy + 64, lambda x, y, e: (
        C_CYAN_BRIGHT if e else (C_CYAN_DIM if (20 < x < 44 and 10 < y < 22) else C_STEEL_DARK)
    ))
    c.rect(ox + 29, oy + 52, 6, 20, C_CYAN)
    c.rect(ox + 30, oy + 54, 4, 4, C_CYAN_BRIGHT)

    # 15: Market stall awning
    ox, oy = cell(15)
    def stall_detail(px, h, t, is_left):
        if h < 12:
            return C_AMBER if (abs(px) % 6 < 3) else C_WALL_DARK
        if not is_left and h > 22:
            return C_WOOD_MID
        if is_left and -18 <= px <= -8 and 16 <= h <= 22:
            return C_AMBER_BRIGHT
        return None
    draw_iso_box(c, ox, oy, 38, C_RUG_MID, C_WALL_MID, C_WALL_DARK, inset=3, detail_fn=stall_detail)

    # 16: Chainlink fence / barrier
    ox, oy = cell(16)
    draw_iso_box(c, ox, oy, 26, C_STEEL_LIGHT, C_STEEL_MID, C_STEEL_DARK, inset=12,
                 detail_fn=lambda px, h, t, l: C_SHADOW_SOFT if (px + h) % 4 == 0 else None)

    # 17: Arun's Desk + Active Cyan Terminal
    ox, oy = cell(17)
    draw_iso_box(c, ox, oy, 16, C_WOOD_LIGHT, C_WOOD_MID, C_WOOD_DARK, inset=7)
    c.rect(ox + 29, oy + 55, 6, 4, C_STEEL_DARK)
    c.rect(ox + 23, oy + 43, 18, 13, C_SHADOW)
    c.rect(ox + 24, oy + 44, 16, 11, C_STEEL_DARK)
    c.rect(ox + 26, oy + 46, 12, 7, C_CYAN)
    c.rect(ox + 27, oy + 47, 8, 3, C_CYAN_BRIGHT)

    # 18: Shortwave Radio Table
    ox, oy = cell(18)
    draw_iso_box(c, ox, oy, 16, C_WOOD_LIGHT, C_WOOD_MID, C_WOOD_DARK, inset=10)
    c.rect(ox + 25, oy + 50, 14, 9, C_SHADOW)
    c.rect(ox + 26, oy + 51, 12, 7, C_STEEL_MID)
    c.rect(ox + 28, oy + 53, 5, 3, C_AMBER_BRIGHT)
    c.rect(ox + 35, oy + 40, 1, 11, C_STEEL_LIGHT)

    # 19: Bookshelf / Notebook Cabinet
    ox, oy = cell(19)
    def shelf_detail(px, h, t, is_left):
        if is_left and h in (8, 16, 24) and -18 <= px <= -4:
            return C_AMBER if px % 3 == 0 else C_WALL_LIGHT
        return None
    draw_iso_box(c, ox, oy, 32, C_WOOD_LIGHT, C_WOOD_MID, C_WOOD_DARK, inset=9, detail_fn=shelf_detail)

    # 20: Kitchen Counter / Sink
    ox, oy = cell(20)
    draw_iso_box(c, ox, oy, 18, C_STEEL_LIGHT, C_WALL_MID, C_WALL_DARK, inset=7)
    c.rect(ox + 27, oy + 55, 10, 5, C_STEEL_DARK)
    c.rect(ox + 31, oy + 51, 2, 5, C_STEEL_LIGHT)

    # 21: Bed / Photo Side-table
    ox, oy = cell(21)
    draw_iso_box(c, ox, oy, 14, C_RUG_MID, C_WOOD_MID, C_WOOD_DARK, inset=6)
    c.rect(ox + 24, oy + 57, 14, 7, C_WALL_LIGHT)
    c.rect(ox + 26, oy + 58, 10, 5, C_AMBER_DIM)

    # 22: Hum-Coupled Street Generator
    ox, oy = cell(22)
    def gen_detail(px, h, t, is_left):
        if is_left and h == 10 and -12 <= px <= -6:
            return C_AMBER_BRIGHT
        if not is_left and h % 5 == 0 and 4 <= px <= 14:
            return C_SHADOW
        return None
    draw_iso_box(c, ox, oy, 26, C_STEEL_LIGHT, C_STEEL_MID, C_STEEL_DARK, inset=6, detail_fn=gen_detail)

    # 23: Signal Equipment Rack
    ox, oy = cell(23)
    def rack_detail(px, h, t, is_left):
        if is_left and -12 <= px <= -4 and h % 6 == 0:
            return C_CYAN if h % 12 == 0 else C_AMBER
        return None
    draw_iso_box(c, ox, oy, 40, C_STEEL_LIGHT, C_STEEL_MID, C_STEEL_DARK, inset=8, detail_fn=rack_detail)

    # 24: Central Relay Terminal Monolith
    ox, oy = cell(24)
    draw_iso_box(c, ox, oy, 22, C_STEEL_LIGHT, C_STEEL_MID, C_STEEL_DARK, inset=6)
    c.rect(ox + 28, oy + 50, 8, 5, C_STEEL_DARK)
    c.rect(ox + 19, oy + 32, 26, 20, C_SHADOW)
    c.rect(ox + 20, oy + 33, 24, 18, C_STEEL_DARK)
    c.rect(ox + 22, oy + 35, 20, 14, C_CYAN_DIM)
    c.rect(ox + 24, oy + 37, 16, 4, C_CYAN_BRIGHT)
    c.rect(ox + 24, oy + 43, 10, 3, C_CYAN)

    c.save_png(os.path.join(OUT_DIR, "tilesets", "lows_iso.png"))
    return c


def draw_character_frame(c: Canvas, ox: int, oy: int, direction: int, step: int,
                         coat_col=C_COAT, coat_shade=C_COAT_SHADE, accent_col=C_CYAN):
    """
    Draw a crisp 32x48 pixel-art character frame at (ox, oy).
    direction: 0=south, 1=west, 2=east, 3=north
    step: 0=idle, 1..4=walk, 5=interact
    """
    # Ground shadow ellipse
    for sy in range(-2, 3):
        for sx in range(-7, 8):
            if (sx / 7.5) ** 2 + (sy / 2.6) ** 2 <= 1.0:
                c.set_px(ox + 16 + sx, oy + 43 + sy, C_SHADOW_SOFT)

    bob = -1 if step in (1, 3) else 0
    leg_l = -1 if step == 1 else (1 if step == 3 else 0)
    leg_r = 1 if step == 1 else (-1 if step == 3 else 0)
    arm_reach = 2 if step == 5 else 0

    # Legs
    c.rect(ox + 12, oy + 33 + bob + leg_l, 3, 9, C_PANTS)
    c.rect(ox + 17, oy + 33 + bob + leg_r, 3, 9, C_PANTS)
    c.rect(ox + 11, oy + 41 + bob + leg_l, 4, 2, C_SHADOW)
    c.rect(ox + 17, oy + 41 + bob + leg_r, 4, 2, C_SHADOW)

    # Torso coat
    c.rect(ox + 10, oy + 20 + bob, 12, 14, C_SHADOW)
    c.rect(ox + 11, oy + 21 + bob, 10, 12, coat_col)
    c.rect(ox + 17, oy + 21 + bob, 4, 12, coat_shade)

    # Collar / Scarf accent
    c.rect(ox + 12, oy + 20 + bob, 8, 2, accent_col)

    # Arms
    if direction == 1:  # west
        c.rect(ox + 8 - arm_reach, oy + 22 + bob, 3 + arm_reach, 3, coat_shade)
        c.rect(ox + 8, oy + 22 + bob, 3, 9, coat_shade)
        c.rect(ox + 8 - arm_reach, oy + 25 + bob if arm_reach else oy + 30 + bob, 3, 2, C_SKIN)
    elif direction == 2:  # east
        c.rect(ox + 21, oy + 22 + bob, 3 + arm_reach, 3, coat_col)
        c.rect(ox + 21, oy + 22 + bob, 3, 9, coat_col)
        c.rect(ox + 21 + arm_reach, oy + 25 + bob if arm_reach else oy + 30 + bob, 3, 2, C_SKIN)
    else:
        c.rect(ox + 8, oy + 22 + bob - leg_l, 3, 9, coat_col)
        c.rect(ox + 21, oy + 22 + bob - leg_r, 3, 9, coat_shade)
        c.rect(ox + 8, oy + 30 + bob - leg_l, 3, 2, C_SKIN)
        c.rect(ox + 21, oy + 30 + bob - leg_r, 3, 2, C_SKIN)

    # Head
    c.rect(ox + 11, oy + 9 + bob, 10, 11, C_SHADOW)
    if direction == 3:  # north (back of head)
        c.rect(ox + 12, oy + 10 + bob, 8, 9, C_HAIR)
    else:
        c.rect(ox + 12, oy + 11 + bob, 8, 8, C_SKIN)
        c.rect(ox + 17, oy + 12 + bob, 3, 7, C_SKIN_SHADE)
        # Hair cap
        c.rect(ox + 11, oy + 9 + bob, 10, 4, C_HAIR)
        c.rect(ox + 11, oy + 12 + bob, 2, 3, C_HAIR)
        # Eyes
        if direction == 0:  # south
            c.set_px(ox + 14, oy + 15 + bob, C_SHADOW)
            c.set_px(ox + 17, oy + 15 + bob, C_SHADOW)
        elif direction == 1:  # west
            c.set_px(ox + 13, oy + 15 + bob, C_SHADOW)
        elif direction == 2:  # east
            c.set_px(ox + 18, oy + 15 + bob, C_SHADOW)


def build_characters():
    # Kai: 6 cols x 4 rows of 32x48 = 192x192
    kai = Canvas(192, 192)
    for d in range(4):
        for s in range(6):
            draw_character_frame(kai, s * 32, d * 48, d, s)
    kai.save_png(os.path.join(OUT_DIR, "sprites", "kai.png"))

    # Mira NPC: 2 cols x 1 row of 32x48 = 64x48 (calm 1px breathing idle, no walking leg)
    npc = Canvas(64, 48)
    draw_character_frame(npc, 0, 0, 0, 0, coat_col=(52, 67, 82, 255), coat_shade=(36, 48, 60, 255), accent_col=C_SCARF_MIRA)
    draw_character_frame(npc, 32, 1, 0, 0, coat_col=(52, 67, 82, 255), coat_shade=(36, 48, 60, 255), accent_col=C_SCARF_MIRA)
    npc.save_png(os.path.join(OUT_DIR, "sprites", "npc.png"))
    return kai, npc


def make_tiled_map(name: str, w: int, h: int, ground: list[int], decor: list[int],
                   collision: list[int], tall: list[int], markers: list[dict], props: dict):
    data = {
        "compressionlevel": -1,
        "height": h,
        "infinite": False,
        "layers": [
            {"data": ground, "height": h, "id": 1, "name": "ground", "opacity": 1, "type": "tilelayer", "visible": True, "width": w, "x": 0, "y": 0},
            {"data": decor, "height": h, "id": 2, "name": "decor", "opacity": 1, "type": "tilelayer", "visible": True, "width": w, "x": 0, "y": 0},
            {"data": collision, "height": h, "id": 3, "name": "collision", "opacity": 0.4, "type": "tilelayer", "visible": False, "width": w, "x": 0, "y": 0},
            {"data": tall, "height": h, "id": 4, "name": "tall_objects", "opacity": 1, "type": "tilelayer", "visible": True, "width": w, "x": 0, "y": 0},
            {"draworder": "topdown", "id": 5, "name": "markers", "objects": markers, "opacity": 1, "type": "objectgroup", "visible": True, "x": 0, "y": 0},
        ],
        "nextlayerid": 6,
        "nextobjectid": len(markers) + 1,
        "orientation": "isometric",
        "properties": [{"name": k, "type": "string", "value": v} for k, v in props.items()],
        "renderorder": "right-down",
        "tiledversion": "1.10.2",
        "tileheight": 32,
        "tilesets": [
            {
                "columns": 8,
                "firstgid": 1,
                "image": "../tilesets/lows_iso.png",
                "imageheight": 288,
                "imagewidth": 512,
                "margin": 0,
                "name": "lows_iso",
                "spacing": 0,
                "tilecount": 24,
                "tileheight": 96,
                "tilewidth": 64,
            }
        ],
        "tilewidth": 64,
        "type": "map",
        "version": "1.10",
        "width": w,
    }
    os.makedirs(os.path.join(OUT_DIR, "maps"), exist_ok=True)
    with open(os.path.join(OUT_DIR, "maps", f"{name}.json"), "w") as f:
        json.dump(data, f, indent=2)


def build_maps():
    # Helper to construct grid arrays
    def grid(w, h, fill=0):
        return [fill] * (w * h)

    def put(arr, w, x, y, val):
        arr[y * w + x] = val

    # ── AREA 01: ARUN'S HOUSE (14x14) ───────────────────────────────────
    W, H = 14, 14
    g = grid(W, H, 1)  # wood floor
    d = grid(W, H, 0)
    col = grid(W, H, 0)
    t = grid(W, H, 0)

    # Backyard moss (y=11..13), computer room concrete (x=8..12, y=2..6)
    for y in range(11, 14):
        for x in range(W):
            put(g, W, x, y, 6)
    for y in range(2, 7):
        for x in range(8, 13):
            put(g, W, x, y, 2)
    # Living room rug
    for y in range(4, 7):
        for x in range(3, 6):
            put(g, W, x, y, 7)

    # Perimeter walls (x=0,13 and y=0,10 with front door at x=6,y=10 and back door at x=10,y=10)
    for x in range(W):
        put(t, W, x, 0, 10 if x in (3, 9) else 9)
        put(col, W, x, 0, 1)
        if x not in (6, 7):
            put(t, W, x, 10, 9 if x != 3 else 10)
            put(col, W, x, 10, 1)
        else:
            put(d, W, x, 10, 8)
    for y in range(1, 11):
        put(t, W, 0, y, 9)
        put(col, W, 0, y, 1)
        put(t, W, 13, y, 9)
        put(col, W, 13, y, 1)
    # Backyard fence
    for x in range(W):
        put(t, W, x, 13, 16)
        put(col, W, x, 13, 1)
    for y in range(11, 13):
        put(t, W, 0, y, 16)
        put(col, W, 0, y, 1)
        put(t, W, 13, y, 16)
        put(col, W, 13, y, 1)

    # Interior room divider (wall at x=7, y=1..6 with doorway at y=4)
    for y in range(1, 7):
        if y != 4:
            put(t, W, 7, y, 9)
            put(col, W, 7, y, 1)

    # Interactable furniture
    # Bed/Photo (x=2, y=2), Bookshelf/Notebook (x=5, y=2), Radio (x=2, y=8), Kitchen (x=11, y=8), Terminal (x=11, y=2), Drawer (x=9, y=2)
    props_coords = [
        (2, 2, 21),
        (5, 2, 19),
        (2, 8, 18),
        (11, 8, 20),
        (11, 2, 17),
        (9, 2, 19),
    ]
    for px, py, tid in props_coords:
        put(t, W, px, py, tid)
        put(col, W, px, py, 1)

    house_markers = [
        {"id": 1, "name": "spawn_start", "type": "spawn", "x": 6.5, "y": 8.5, "properties": [{"name": "facing", "type": "string", "value": "north"}]},
        {"id": 2, "name": "spawn_from_hollows", "type": "spawn", "x": 6.5, "y": 9.5, "properties": [{"name": "facing", "type": "string", "value": "north"}]},
        {"id": 3, "name": "house_photo", "type": "interactable", "x": 2.5, "y": 2.5, "properties": [{"name": "interactableId", "type": "string", "value": "house_photo"}]},
        {"id": 4, "name": "house_notebook", "type": "interactable", "x": 5.5, "y": 2.5, "properties": [{"name": "interactableId", "type": "string", "value": "house_notebook"}]},
        {"id": 5, "name": "house_radio", "type": "interactable", "x": 2.5, "y": 8.5, "properties": [{"name": "interactableId", "type": "string", "value": "house_radio"}]},
        {"id": 6, "name": "house_terminal", "type": "interactable", "x": 11.5, "y": 2.5, "properties": [{"name": "interactableId", "type": "string", "value": "house_terminal"}]},
        {"id": 7, "name": "house_records", "type": "interactable", "x": 9.5, "y": 2.5, "properties": [{"name": "interactableId", "type": "string", "value": "house_records"}]},
        {"id": 8, "name": "to_hollows", "type": "transition", "x": 6.5, "y": 11.2, "properties": [{"name": "targetScene", "type": "string", "value": "HollowsScene"}, {"name": "targetSpawn", "type": "string", "value": "spawn_from_house"}]},
    ]
    make_tiled_map("house", W, H, g, d, col, t, house_markers, {"areaTitle": "Arun's House — The Hollows"})

    # ── AREA 02: THE HOLLOWS STREETS (16x14) ─────────────────────────────
    W, H = 16, 14
    g = grid(W, H, 3)  # damp asphalt
    d = grid(W, H, 0)
    col = grid(W, H, 0)
    t = grid(W, H, 0)

    # Sidewalk slabs (y=2..4, y=10..11) and puddle tiles
    for y in range(2, 5):
        for x in range(1, 15):
            put(g, W, x, y, 4)
    for y in range(10, 12):
        for x in range(1, 15):
            put(g, W, x, y, 4)
    put(g, W, 6, 7, 4)
    put(g, W, 10, 6, 4)

    # Perimeter buildings & fences
    for x in range(W):
        put(t, W, x, 0, 11 if x % 3 != 0 else 10)
        put(col, W, x, 0, 1)
        put(t, W, x, 13, 16)
        put(col, W, x, 13, 1)
    for y in range(1, 13):
        put(t, W, 0, y, 11)
        put(col, W, 0, y, 1)
        if y not in (6, 7):
            put(t, W, 15, y, 16)
            put(col, W, 15, y, 1)
        else:
            put(d, W, 15, y, 14)

    # House return threshold (x=2, y=1), Market stall (x=5..6, y=2), Mira NPC (x=7, y=3), Generator (x=3, y=10), Relay gate beacon (x=14, y=5)
    put(d, W, 2, 1, 8)
    put(col, W, 7, 3, 1)  # Solid collision for Mira NPC
    for px, py, tid in [(5, 2, 15), (6, 2, 15), (9, 2, 19), (3, 10, 22), (14, 5, 14)]:
        put(t, W, px, py, tid)
        put(col, W, px, py, 1)

    hollows_markers = [
        {"id": 1, "name": "spawn_from_house", "type": "spawn", "x": 2.5, "y": 2.5, "properties": [{"name": "facing", "type": "string", "value": "south"}]},
        {"id": 2, "name": "spawn_from_relay", "type": "spawn", "x": 13.5, "y": 6.5, "properties": [{"name": "facing", "type": "string", "value": "west"}]},
        {"id": 3, "name": "npc_mira", "type": "npc", "x": 7.5, "y": 3.5, "properties": [{"name": "interactableId", "type": "string", "value": "hollows_mira"}]},
        {"id": 4, "name": "hollows_board", "type": "interactable", "x": 9.5, "y": 2.5, "properties": [{"name": "interactableId", "type": "string", "value": "hollows_board"}]},
        {"id": 5, "name": "hollows_generator", "type": "interactable", "x": 3.5, "y": 10.5, "properties": [{"name": "interactableId", "type": "string", "value": "hollows_generator"}]},
        {"id": 6, "name": "hollows_gate", "type": "interactable", "x": 14.5, "y": 5.5, "properties": [{"name": "interactableId", "type": "string", "value": "hollows_gate"}]},
        {"id": 7, "name": "to_house", "type": "transition", "x": 2.5, "y": 1.4, "properties": [{"name": "targetScene", "type": "string", "value": "HouseScene"}, {"name": "targetSpawn", "type": "string", "value": "spawn_from_hollows"}]},
        {"id": 8, "name": "to_relay", "type": "transition", "x": 14.8, "y": 6.5, "properties": [{"name": "targetScene", "type": "string", "value": "RelayScene"}, {"name": "targetSpawn", "type": "string", "value": "spawn_from_hollows"}, {"name": "requiresFlag", "type": "string", "value": "relay_unlocked"}]},
    ]
    make_tiled_map("hollows", W, H, g, d, col, t, hollows_markers, {"areaTitle": "The Hollows — Meridian Sector 04"})

    # ── AREA 03: THE FORGOTTEN RELAY (14x14) ─────────────────────────────
    W, H = 14, 14
    g = grid(W, H, 5)  # steel grating
    d = grid(W, H, 0)
    col = grid(W, H, 0)
    t = grid(W, H, 0)

    # Perimeter industrial bulkheads with west entry at y=6..7
    for x in range(W):
        put(t, W, x, 0, 12)
        put(col, W, x, 0, 1)
        put(t, W, x, 13, 12)
        put(col, W, x, 13, 1)
    for y in range(1, 13):
        if y not in (6, 7):
            put(t, W, 0, y, 12)
            put(col, W, 0, y, 1)
        else:
            put(d, W, 0, y, 8)
        put(t, W, 13, y, 12)
        put(col, W, 13, y, 1)

    # Signal equipment racks + abandoned workstation + central monolith terminal
    for px, py, tid in [(4, 3, 23), (5, 3, 23), (4, 10, 23), (8, 9, 19), (10, 6, 24)]:
        put(t, W, px, py, tid)
        put(col, W, px, py, 1)

    relay_markers = [
        {"id": 1, "name": "spawn_from_hollows", "type": "spawn", "x": 1.8, "y": 6.5, "properties": [{"name": "facing", "type": "string", "value": "east"}]},
        {"id": 2, "name": "relay_rack", "type": "interactable", "x": 4.5, "y": 3.5, "properties": [{"name": "interactableId", "type": "string", "value": "relay_rack"}]},
        {"id": 3, "name": "relay_log", "type": "interactable", "x": 8.5, "y": 9.5, "properties": [{"name": "interactableId", "type": "string", "value": "relay_log"}]},
        {"id": 4, "name": "relay_terminal", "type": "interactable", "x": 10.5, "y": 6.5, "properties": [{"name": "interactableId", "type": "string", "value": "relay_terminal"}]},
        {"id": 5, "name": "to_hollows", "type": "transition", "x": 0.9, "y": 6.5, "properties": [{"name": "targetScene", "type": "string", "value": "HollowsScene"}, {"name": "targetSpawn", "type": "string", "value": "spawn_from_relay"}]},
    ]
    make_tiled_map("relay", W, H, g, d, col, t, relay_markers, {"areaTitle": "Forgotten Relay — Node 07"})


def build_preview_diorama(tileset: Canvas, kai: Canvas):
    """Render a crisp 960x540 isometric diorama preview (scaled 2x from 480x270)."""
    small = Canvas(480, 270, fill=C_SHADOW)

    # Subtle cool grey-blue atmospheric fog gradient in background
    for y in range(270):
        t = max(0.0, min(1.0, (140 - y) / 140.0))
        r = int(12 + t * 28)
        g = int(18 + t * 38)
        b = int(26 + t * 48)
        for x in range(480):
            small.set_px(x, y, (r, g, b, 255))

    # Mini isometric floor + walls + glowing terminal + Kai
    origin_x, origin_y = 208, 92
    for wy in range(7):
        for wx in range(7):
            sx = origin_x + (wx - wy) * 32
            sy = origin_y + (wx + wy) * 16
            gid = 2 if wx >= 3 else 1
            if wx == 1 and 2 <= wy <= 4:
                gid = 7
            tx, ty = ((gid - 1) % 8) * 64, ((gid - 1) // 8) * 96
            small.blit(tileset, sx, sy - 64, tx, ty, 64, 96)

            # Walls & props
            prop = 0
            if wy == 0:
                prop = 10 if wx in (2, 5) else 9
            elif wx == 0:
                prop = 9
            elif wx == 5 and wy == 2:
                prop = 17  # active cyan terminal
            elif wx == 2 and wy == 1:
                prop = 19  # bookshelf
            elif wx == 1 and wy == 5:
                prop = 18  # shortwave radio
            if prop:
                px, py = ((prop - 1) % 8) * 64, ((prop - 1) // 8) * 96
                small.blit(tileset, sx, sy - 64, px, py, 64, 96)

    # Place Kai inspecting near terminal
    kx = origin_x + (4 - 3) * 32 + 16
    ky = origin_y + (4 + 3) * 16 - 26
    small.blit(kai, kx, ky, 32 * 5, 48 * 3, 32, 48)

    # Subtle cyan glow halo around terminal + warm amber glow around window
    for y in range(270):
        for x in range(480):
            d_cyan = math.hypot(x - 318, y - 134)
            if d_cyan < 54:
                a = int((1 - d_cyan / 54) ** 2 * 55)
                small.set_px(x, y, (110, 196, 216, a))
            d_amber = math.hypot(x - 216, y - 94)
            if d_amber < 62:
                a = int((1 - d_amber / 62) ** 2 * 45)
                small.set_px(x, y, (217, 155, 78, a))

    # Nearest-neighbor 2x upscale to 960x540
    large = Canvas(960, 540)
    for y in range(270):
        for x in range(480):
            s_idx = (y * 480 + x) * 4
            col = (small.buf[s_idx], small.buf[s_idx + 1], small.buf[s_idx + 2], small.buf[s_idx + 3])
            large.rect(x * 2, y * 2, 2, 2, col)

    large.save_png(os.path.join(OUT_DIR, "backgrounds", "preview.png"))


def main():
    tileset = build_tileset()
    kai, _ = build_characters()
    build_maps()
    build_preview_diorama(tileset, kai)
    print("Generated Dead Signal assets cleanly in", OUT_DIR)


if __name__ == "__main__":
    main()
