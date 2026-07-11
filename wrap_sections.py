import os
import re

components_dir = "src/components"
for filename in os.listdir(components_dir):
    if not filename.endswith(".tsx") or filename in ["ui.tsx", "index.tsx", "FadeIn.tsx"]:
        continue
    filepath = os.path.join(components_dir, filename)
    with open(filepath, "r") as f:
        content = f.read()
    
    if "<section" in content and "import { FadeIn }" not in content:
        content = "import { FadeIn } from './FadeIn';\n" + content
        content = re.sub(r'(<section[^>]*>)', r'<FadeIn>\1', content)
        content = content.replace("</section>", "</section></FadeIn>")
        
        with open(filepath, "w") as f:
            f.write(content)

