import sys, time, torch
from diffusers import AutoPipelineForText2Image
torch.set_num_threads(4)
pipe = AutoPipelineForText2Image.from_pretrained("stabilityai/sdxl-turbo", torch_dtype=torch.bfloat16, variant="fp16")
P = {
 "village": "documentary photograph, 1940s Gujarat village at dawn, Indian dairy farmers in white dhoti and turban carrying aluminium milk cans on a dirt road, cows, mud houses, warm golden light, film grain, realistic",
 "collect": "photograph of Indian village women in colourful saris standing in a queue holding steel milk vessels at a small village milk collection centre in Gujarat, morning light, realistic, detailed",
 "strike":  "photograph, angry Indian farmers in white dhoti and turban standing with arms crossed behind a row of large tall aluminium milk churns with lids, refusing to sell milk, 1940s Gujarat village, dusty evening light, realistic",
 "paid":    "photograph, 1940s India, poor Gujarati dairy farmers in white dhoti and turban waiting with aluminium milk cans at the gate of a dairy, a buyer in a suit counting a few coins into a farmer's hand, worried faces, warm light, realistic, film grain",
 "butter":  "close-up food photograph of a golden block of butter on a slice of toast on a wooden table, glass of milk behind, soft window light, realistic, no text",
}
for k in (sys.argv[1:] or P):
    t = time.time(); g = torch.Generator().manual_seed(int(__import__('os').environ.get('SEED','7')))
    im = pipe(prompt=P[k], num_inference_steps=4, guidance_scale=0.0, width=768, height=768, generator=g).images[0]
    im.save(f"gen/{k}.png"); print(k, round(time.time() - t), "s", flush=True)
