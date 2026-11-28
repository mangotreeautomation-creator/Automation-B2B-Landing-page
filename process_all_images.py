import os
from PIL import Image

images_info = [
    {
        "id": "mentor-opt1-suit",
        "src": r"C:/Users/alfaz/.gemini/antigravity/brain/b80f731b-2bba-41ed-8905-1a6c81d7c3e6/.user_uploaded/media_1795853175026_22cf7b83.jpg",
        "crop_top_offset": 0.0,
        "crop_height_pct": 0.95
    },
    {
        "id": "mentor-opt2-polo",
        "src": r"C:/Users/alfaz/.gemini/antigravity/brain/b80f731b-2bba-41ed-8905-1a6c81d7c3e6/.user_uploaded/media_1795854625460_4fda423f.jpg",
        "crop_top_offset": 0.0,
        "crop_height_pct": 0.95
    },
    {
        "id": "mentor-opt3-kurta",
        "src": r"C:/Users/alfaz/.gemini/antigravity/brain/b80f731b-2bba-41ed-8905-1a6c81d7c3e6/.user_uploaded/media_1795854625466_d33e8765.jpg",
        "crop_top_offset": 0.07,  # head starts slightly lower down
        "crop_height_pct": 0.85
    }
]

os.makedirs("public/images", exist_ok=True)

for item in images_info:
    img = Image.open(item["src"])
    w, h = img.size
    name = item["id"]
    print(f"Processing {name}: {w}x{h}")
    
    # Save original high-res jpeg
    img.save(f"public/images/{name}.jpg", "JPEG", quality=95)
    
    # Hero Crop (Aspect ratio ~ 4:5 or 3.2:4)
    top = int(h * item["crop_top_offset"])
    bottom = min(h, int(top + h * item["crop_height_pct"]))
    crop_h = bottom - top
    target_ratio = 3.2 / 4.0
    
    if w / crop_h > target_ratio:
        new_w = int(crop_h * target_ratio)
        left = (w - new_w) // 2
        hero_crop = img.crop((left, top, left + new_w, bottom))
    else:
        new_h = int(w / target_ratio)
        hero_crop = img.crop((0, top, w, min(h, top + new_h)))
        
    hero_res = hero_crop.resize((640, 800), Image.Resampling.LANCZOS)
    hero_res.save(f"public/images/{name}-hero.webp", "WEBP", quality=92)
    print(f"Saved public/images/{name}-hero.webp ({hero_res.size})")
    
    # Mentor Section Crop (Aspect ratio ~ 4:5)
    target_ratio_mentor = 4.0 / 5.0
    if w / crop_h > target_ratio_mentor:
        new_w = int(crop_h * target_ratio_mentor)
        left = (w - new_w) // 2
        mentor_crop = img.crop((left, top, left + new_w, bottom))
    else:
        new_h = int(w / target_ratio_mentor)
        mentor_crop = img.crop((0, top, w, min(h, top + new_h)))
        
    mentor_res = mentor_crop.resize((500, 625), Image.Resampling.LANCZOS)
    mentor_res.save(f"public/images/{name}-mentor.webp", "WEBP", quality=92)
    print(f"Saved public/images/{name}-mentor.webp ({mentor_res.size})")

print("All 3 mentor options processed successfully!")
