import os
from flask import Flask, render_template, send_from_directory

app = Flask(__name__)
app.config["SECRET_KEY"] = os.environ.get("SECRET_KEY", "dev-secret-key-change-me")

PROJECTS = [
    {
        "title": "Neon Drift",
        "tag": "gaming",
        "desc": "A procedurally-generated racing demo built in Python + Pygame with a synthwave palette.",
        "stack": ["Python", "Pygame", "Procedural"],
        "link": "#",
    },
    {
        "title": "SysMon Dashboard",
        "tag": "tech",
        "desc": "Real-time system metrics dashboard streaming over WebSockets with a retro terminal aesthetic.",
        "stack": ["Flask", "Socket.IO", "Chart.js"],
        "link": "#",
    },
    {
        "title": "Pixel Quest",
        "tag": "gaming",
        "desc": "A small RPG prototype with an inventory system and turn-based combat, rendered in pixel art.",
        "stack": ["Python", "Godot", "Aseprite"],
        "link": "#",
    },
    {
        "title": "DevOps Toolkit",
        "tag": "tech",
        "desc": "CLI utilities for automating deployments, log tailing and container health checks.",
        "stack": ["Python", "Docker", "Click"],
        "link": "#",
    },
]

SKILLS = [
    "Python", "Flask", "TailwindCSS", "Excel", "NumPy", "Pandas",
    "Matplotlib", "PowerBI", "Git", "ClaudeCode", "IncidentManagement",
    "CriticalIncidentManagement", "ProblemManagement",
]


@app.route("/")
def index():
    return render_template("index.html", projects=PROJECTS, skills=SKILLS, page="portfolio")


@app.route("/beyond-code")
def beyond_code():
    return render_template("beyond-code.html", page="beyond-code")


GAMES_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "assets", "games")
ASSETS_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "assets")


@app.route("/assets/games/<path:filename>")
def game_image(filename):
    return send_from_directory(GAMES_DIR, filename)


@app.route("/assets/<path:filename>")
def asset_file(filename):
    return send_from_directory(ASSETS_DIR, filename)


@app.route("/health")
def health():
    return {"status": "ok"}, 200


if __name__ == "__main__":
    app.run(debug=True, port=int(os.environ.get("PORT", 5000)))