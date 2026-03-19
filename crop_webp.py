import os
from PIL import Image

image_dir = "public"
files_to_crop = [
    "chatgpt-logo-transparent-background-free-png.webp",
    "claude-icon.webp",
    "gemini logoonly.webp",
    "n8nlogo only.webp",
    "perplexity_icon-logo_brandlogos.net_a9d3e-300x346.webp",
    "supabase-logoonly.webp",
    "v0 (1).webp"
]

for filename in files_to_crop:
    filepath = os.path.join(image_dir, filename)
    if not os.path.exists(filepath):
        print(f"Skipping {filename}, file not found.")
        continue
    
    try:
        img = Image.open(filepath)
        # Convert to RGBA if not already
        img = img.convert("RGBA")
        
        # Get bounding box of non-transparent areas
        bbox = img.getbbox()
        if bbox:
            print(f"Cropping {filename} from {img.size} to {bbox}")
            cropped_img = img.crop(bbox)
            # Save back replacing the original
            cropped_img.save(filepath, format="WEBP")
        else:
            print(f"Skipping {filename}, no non-transparent areas found.")
            
    except Exception as e:
        print(f"Error processing {filename}: {e}")

print("Done cropping.")
