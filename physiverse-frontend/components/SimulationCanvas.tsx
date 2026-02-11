"use client";
import { useEffect, useRef, useState } from "react";
import axios from "axios";

export default function SimulationCanvas({ problem }: any) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);

  const [error, setError] = useState<string>("");

  useEffect(() => {
    if (!problem) {
      setError("");
      return;
    }

    axios
      .post("http://127.0.0.1:8001/simulate", {
        problem: problem,
      })
      .then((res) => {
        setError("");
        startAnimation(res.data.x, res.data.y);
      })
      .catch((err) => {
        console.log("ERROR:", err);
        setError("Failed to simulate problem");
      });

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [problem]);

  const startAnimation = (x: number[], y: number[]) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (x.length === 0 || y.length === 0) return;

    const maxX = Math.max(...x);
    const maxY = Math.max(...y);

    const scaleX = canvas.width / (maxX * 1.2);
    const scaleY = canvas.height / (maxY * 1.2);
    const scale = Math.min(scaleX, scaleY);

    let frame = 0;

    const drawFrame = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw path
      ctx.beginPath();
      ctx.moveTo(0, canvas.height);

      for (let i = 0; i < frame; i++) {
        ctx.lineTo(x[i] * scale, canvas.height - y[i] * scale);
      }

      ctx.strokeStyle = "#00ffff";
      ctx.lineWidth = 2;
      ctx.stroke();

      // Draw ball
      if (frame < x.length) {
        ctx.beginPath();
        ctx.arc(
          x[frame] * scale,
          canvas.height - y[frame] * scale,
          6,
          0,
          2 * Math.PI
        );
        ctx.fillStyle = "#ffcc00";
        ctx.fill();
      }

      ctx.fillStyle = "#ffffff";
      ctx.font = "14px Arial";
      ctx.fillText("Projectile Simulation", 10, 20);

      frame++;

      if (frame < x.length) {
        animationRef.current = requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();
  };

  return (
    <div>
      {error && (
        <div className="mb-4 p-3 bg-red-900 text-red-200 rounded-lg">
          {error}
        </div>
      )}
      <canvas
        ref={canvasRef}
        width={600}
        height={400}
        className="mt-6 bg-black rounded-xl border border-gray-600"
      />
    </div>
  );
}
