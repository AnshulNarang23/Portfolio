import colorsys

# HSL values in Python's colorsys are from 0.0 to 1.0
h = 230 / 360.0
s = 25 / 100.0
l = 6 / 100.0

r, g, b = colorsys.hls_to_rgb(h, l, s)

# Convert to 0-255
r_255 = int(round(r * 255))
g_255 = int(round(g * 255))
b_255 = int(round(b * 255))

hex_code = f"#{r_255:02x}{g_255:02x}{b_255:02x}"
print(f"RGB: ({r_255}, {g_255}, {b_255})")
print(f"HEX: {hex_code.upper()}")
