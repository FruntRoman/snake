import React, { useEffect, useRef, useState } from "react";
import Controls from "./Controls";

type Point = { x: number; y: number };

const SnakeGame: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState<Point[]>([{ x: 10, y: 10 }]);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [dir, setDir] = useState<Point>({ x: 0, y: -1 });
  const [score, setScore] = useState(0);
  const [highscore, setHighscore] = useState(
    Number(localStorage.getItem("snake-highscore")) || 0
  );
  const [running, setRunning] = useState(true);

  const gridSize = 20;
  const tileCount = 20;

  const getRandomCoord = () => ({
    x: Math.floor(Math.random() * tileCount),
    y: Math.floor(Math.random() * tileCount),
  });

  const resetGame = () => {
    const newScore = score;
    if (newScore > highscore) {
      localStorage.setItem("snake-highscore", String(newScore));
      setHighscore(newScore);
    }

    setSnake([{ x: 10, y: 10 }]);
    setFood(getRandomCoord());
    setDir({ x: 0, y: -1 });
    setScore(0);
    setRunning(true);
  };

  const changeDirection = (e: KeyboardEvent) => {
    const { key } = e;
    if (key === "ArrowUp" && dir.y !== 1) setDir({ x: 0, y: -1 });
    if (key === "ArrowDown" && dir.y !== -1) setDir({ x: 0, y: 1 });
    if (key === "ArrowLeft" && dir.x !== 1) setDir({ x: -1, y: 0 });
    if (key === "ArrowRight" && dir.x !== -1) setDir({ x: 1, y: 0 });
  };

  const tick = () => {
    if (!running) return;

    const newSnake = [...snake];
    const head = { ...newSnake[0] };
    head.x += dir.x;
    head.y += dir.y;

    // Game over
    if (
      head.x < 0 ||
      head.x >= tileCount ||
      head.y < 0 ||
      head.y >= tileCount ||
      newSnake.some((s) => s.x === head.x && s.y === head.y)
    ) {
      setRunning(false);
      return;
    }

    newSnake.unshift(head);

    if (head.x === food.x && head.y === food.y) {
      setScore((prev) => prev + 1);
      setFood(getRandomCoord());
    } else {
      newSnake.pop();
    }

    setSnake(newSnake);
  };

  const draw = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!ctx || !canvas) return;

    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Food
    ctx.fillStyle = "red";
    ctx.fillRect(food.x * gridSize, food.y * gridSize, gridSize, gridSize);

    // Snake
    ctx.fillStyle = "lime";
    snake.forEach((part) =>
      ctx.fillRect(part.x * gridSize, part.y * gridSize, gridSize, gridSize)
    );
  };

  useEffect(() => {
    window.addEventListener("keydown", changeDirection);
    const interval = setInterval(() => {
      tick();
      draw();
    }, 120);

    return () => {
      clearInterval(interval);
      window.removeEventListener("keydown", changeDirection);
    };
  });

  return (
    <div style={{ textAlign: "center" }}>
      <h2>🐍 Змійка</h2>
      <p>
        Очки: {score} | Рекорд: {highscore}
      </p>
      <canvas
        ref={canvasRef}
        width={tileCount * gridSize}
        height={tileCount * gridSize}
        style={{ border: "2px solid white", background: "#111" }}
      />
      <div>
        {!running && (
          <button
            onClick={resetGame}
            style={{
              padding: "10px 20px",
              marginBottom: "10px",
              fontSize: "16px",
              fontWeight: "bold",
              borderRadius: "8px",
              border: "none",
              backgroundColor: "#1abc9c",
              color: "white",
              cursor: "pointer",
              boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
            }}
          >
            Почати спочатку
          </button>
        )}
      </div>
      <Controls
        onDirectionChange={(newDir) => {
          if (
            (newDir.x === -dir.x && newDir.x !== 0) ||
            (newDir.y === -dir.y && newDir.y !== 0)
          )
            return; // ігнор якщо навпаки
          setDir(newDir);
        }}
      />
    </div>
  );
};

export default SnakeGame;
