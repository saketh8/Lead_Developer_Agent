import cv2
import os
import numpy as np
from PIL import Image, ImageSequence

def convert_webp_to_mov(webp_path, output_path, fps=10):
    print(f"Converting {webp_path} to {output_path}...")
    
    try:
        # Open the WebP file with PIL
        im = Image.open(webp_path)
        
        # Get dimensions
        width, height = im.size
        
        # Define the codec and create VideoWriter object
        fourcc = cv2.VideoWriter_fourcc(*'avc1') 
        out = cv2.VideoWriter(output_path, fourcc, fps, (width, height))
        
        frame_count = 0
        
        # Iterate through frames
        for frame in ImageSequence.Iterator(im):
            # Convert PIL image to OpenCV format (RGB -> BGR)
            frame = frame.convert('RGB')
            opencv_frame = np.array(frame)
            opencv_frame = opencv_frame[:, :, ::-1].copy() 
            
            out.write(opencv_frame)
            frame_count += 1
            
        out.release()
        print(f"Conversion complete! Processed {frame_count} frames.")
        
    except Exception as e:
        print(f"Error converting {webp_path}: {str(e)}")

# Convert the retry video
base_dir = "/Users/saketh/Desktop/Agents/Lead_Developer_Agent/blog/images"
videos = [
    "code_completion_retry.webp"
]

for video in videos:
    input_path = os.path.join(base_dir, video)
    output_path = os.path.join(base_dir, video.replace(".webp", ".mov"))
    
    if os.path.exists(input_path):
        convert_webp_to_mov(input_path, output_path)
    else:
        print(f"File not found: {input_path}")
