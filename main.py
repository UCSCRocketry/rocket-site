import os

import yaml
from PIL import Image


def define_env(env):
    leads_path = os.path.join(env.project_dir, "docs", "leadership", "leads.yml")
    with open(leads_path, "r", encoding="utf-8") as f:
        leads_data = yaml.safe_load(f)
    env.variables["leads"] = leads_data

    @env.macro
    def portrait_size(lead_id):
        path = os.path.join(env.project_dir, "docs", "assets", "team", f"{lead_id}.webp")
        with Image.open(path) as portrait:
            return f'width="{portrait.width}" height="{portrait.height}"'
