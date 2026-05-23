import colorsys

def hex_to_hsl_and_rgb(hex_code):
    hex_code = hex_code.lstrip('#')
    r = int(hex_code[0:2], 16) / 255.0
    g = int(hex_code[2:4], 16) / 255.0
    b = int(hex_code[4:6], 16) / 255.0
    
    h, l, s = colorsys.rgb_to_hls(r, g, b)
    
    h_deg = int(round(h * 360))
    s_pct = int(round(s * 100))
    l_pct = int(round(l * 100))
    
    r_255 = int(round(r * 255))
    g_255 = int(round(g * 255))
    b_255 = int(round(b * 255))
    
    print(f"HEX: #{hex_code.upper()}")
    print(f"  RGB: rgb({r_255}, {g_255}, {b_255})")
    print(f"  HSL: hsl({h_deg}, {s_pct}%, {l_pct}%)")
    print(f"  RGBA Glow (0.2 opacity): rgba({r_255}, {g_255}, {b_255}, 0.2)")
    print(f"  RGBA Glow (0.15 opacity): rgba({r_255}, {g_255}, {b_255}, 0.15)")
    print(f"  RGBA Glow (0.1 opacity): rgba({r_255}, {g_255}, {b_255}, 0.1)")

hex_to_hsl_and_rgb("#CA763A")
hex_to_hsl_and_rgb("#134B42")
