from moviepy import *
import os

base = r"C:\Users\Adnan\.agnes\temporary\2026-08-24\20260824_1\work"
video_dir = os.path.join(base, ".agnes", "artifacts", "videos")

clips_data = [
    (os.path.join(video_dir, "agnes-video-20260824-110452-01a03371d2a2779190a64c779f53e644.mp4"), "POV: You opened the IAMS.", "They know that sound."),
    (os.path.join(video_dir, "agnes-video-20260824-110501-01a03371f49f7f72b01962f776c9350c.mp4"), "Mealtime = their favorite time.", "Bring a little more excitement to every bowl."),
    (os.path.join(video_dir, "agnes-video-20260824-110447-01a03371be24743084f69c1dbdadc0da.mp4"), "Cat-approved flavor. 🐾", "For the little food critic who expects the best."),
    (os.path.join(video_dir, "agnes-video-20260824-110540-01a033728d08798090496c832f2a8095.mp4"), "More purrs. More play. More IAMS.", "A great meal can make every day feel even better."),
    (os.path.join(video_dir, "agnes-video-20260824-110543-01a0337298ab7903a9c6dc57ece5a904.mp4"), "IAMS — made for their happy place.", "IAMS. Make their mealtime matter."),
]

FONT = r"C:\Windows\Fonts\arial.ttf"
clips = []
for path, text, voiceover in clips_data:
    clip = VideoFileClip(path)
    txt = TextClip(font=FONT, text=text, font_size=48, color="white", stroke_color="black", stroke_width=2).with_position(("center", 0.15)).with_duration(clip.duration)
    sub = TextClip(font=FONT, text=voiceover, font_size=36, color="#FFD700", stroke_color="black", stroke_width=1).with_position(("center", 0.85)).with_duration(clip.duration)
    clip = CompositeVideoClip([clip, txt, sub])
    clips.append(clip)

final = concatenate_videoclips(clips, method="compose")
output_path = os.path.join(base, "IAMS_Mealtime_Magic_Reel.mp4")
final.write_videofile(output_path, fps=30, codec="libx264", audio=False, preset="medium")
print(f"Reel saved to: {output_path}")
