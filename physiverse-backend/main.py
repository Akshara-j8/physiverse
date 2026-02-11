from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import numpy as np
import math
import re

app = FastAPI(title="Physiverse Backend")

# ✅ Allow all origins (for development)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request model
class SimulationRequest(BaseModel):
    problem: str


# 🔥 Improved parser
def parse_problem(text: str):
    text = text.lower()

    velocity = None
    angle = None
    gravity = 9.8

    # Extract velocity (e.g., 20 m/s)
    vel_match = re.search(r'(\d+(\.\d+)?)\s*m/s', text)
    if vel_match:
        velocity = float(vel_match.group(1))

    # Horizontal throw detection
    if "horizontal" in text:
        angle = 0

    # Extract angle (e.g., 45 degrees or 45°)
    angle_match = re.search(r'(\d+(\.\d+)?)\s*(degree|degrees|°)', text)
    if angle_match:
        angle = float(angle_match.group(1))

    # Default values if missing
    if velocity is None:
        velocity = 20

    if angle is None:
        angle = 45

    return velocity, angle, gravity


# 🚀 Projectile simulation
def simulate_projectile(velocity, angle, gravity):
    angle_rad = math.radians(angle)

    vx = velocity * math.cos(angle_rad)
    vy = velocity * math.sin(angle_rad)

    # If horizontal throw, calculate time differently
    if angle == 0:
        # assume default height if not given
        h = 10
        t_flight = math.sqrt((2 * h) / gravity)
    else:
        t_flight = (2 * vy) / gravity

    t = np.linspace(0, t_flight, 200)

    x = vx * t
    y = vy * t - 0.5 * gravity * t**2

    return x.tolist(), y.tolist()


@app.post("/simulate")
async def simulate(request: SimulationRequest):
    velocity, angle, gravity = parse_problem(request.problem)
    x, y = simulate_projectile(velocity, angle, gravity)

    return {
        "x": x,
        "y": y,
        "type": "projectile"
    }
