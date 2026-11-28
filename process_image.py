import os
from PIL import Image

src_path = "C:/Users/alfaz/.gemini/antigravity/brain/b80f731b-2bba-41ed-8905-1a6c81d7c3e6/.user_uploaded/media_1795853175026_22cf7b83.jpg"
os.makedirs("public/images", exist_ok=True)

img = Image.open(src_path)
w, h = img.size
print(f"Original image size: {w}x{h}")

# 1. Main high-quality version
main_out = "public/images/rohit-singh.jpg"
img.save(main_out, "JPEG", quality=95)
print(f"Saved {main_out}")

# 2. Hero Section version:
# The user said: "Crop kr lo accha look kr lo jo better lage or waha laga do"
# Let's create an elegant crop focused on head & torso (arms crossed with watch)
# Aspect ratio ~ 4:5 or 3:4 for vertical mentor presentation
# Let's make sure the composition is balanced
crop_box_hero = (0, 0, w, int(h * 0.95)) # slight bottom trim to keep focus on posture
hero_img = img.crop(crop_box_hero)
hero_img.thumbnail((800, 1000), Image.Resampling.LANCZOS)
hero_img.save("public/images/rohit-singh-hero.webp", "WEBP", quality=92)
print("Saved public/images/rohit-singh-hero.webp")

# 3. Mentor Section version:
# Mentor section uses a clean portrait card (width 256, height 320 -> ~ 4:5 aspect ratio)
# Let's crop slightly tighter for the mentor card
target_ratio = 4 / 5
if w / h > target_ratio:
    new_w = int(h * target_ratio)
    left = (w - new_w) // 2
    mentor_crop = img.crop((left, 0, left + new_w, h))
else:
    new_h = int(w / target_ratio)
    top = int(h * 0.02) # slightly down from top
    mentor_crop = img.crop((0, top, w, min(h, top + new_h)))

mentor_crop.thumbnail((600, 750), Image.Resampling.LANCZOS)
mentor_crop.save("public/images/rohit-singh-mentor.webp", "WEBP", quality=92)
print("Saved public/images/rohit-singh-mentor.webp")
