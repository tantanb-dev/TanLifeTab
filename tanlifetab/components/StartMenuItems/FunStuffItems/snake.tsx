'use client';

import { useEffect, useRef, useState, type KeyboardEvent } from "react";

const BOARD_WIDTH = 12;
const BOARD_HEIGHT = 6;
const TICK_MS = 250;

interface Position {
    x: number;
    y: number;
}

type GameStatus = "ready" | "running" | "over" | "won";

const INITIAL_SNAKE: Position[] = [{ x: 2, y: 1 }];
const INITIAL_FOOD: Position = { x: 8, y: 3 };

function getRandomFood(snake: Position[]): Position | null {
    const emptyCells: Position[] = [];

    for (let y = 0; y < BOARD_HEIGHT; y++) {
        for (let x = 0; x < BOARD_WIDTH; x++) {
            if (!snake.some((segment) => segment.x === x && segment.y === y)) {
                emptyCells.push({ x, y });
            }
        }
    }

    if (emptyCells.length === 0) return null;
    return emptyCells[Math.floor(Math.random() * emptyCells.length)];
}

export default function Snake() {
    const [snake, setSnake] = useState<Position[]>(INITIAL_SNAKE);
    const [direction, setDirection] = useState<Position>({ x: 0, y: 0 });
    const [food, setFood] = useState<Position | null>(INITIAL_FOOD);
    const [score, setScore] = useState(0);
    const [status, setStatus] = useState<GameStatus>("ready");
    const snakeRef = useRef(snake);
    const gameRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        gameRef.current?.focus();
    }, []);

    useEffect(() => {
        if (status !== "running" || (direction.x === 0 && direction.y === 0)) return;

        const interval = setInterval(() => {
            const currentSnake = snakeRef.current;
            const head = currentSnake[0];
            const newHead = {
                x: head.x + direction.x,
                y: head.y + direction.y,
            };
            const ateFood = food !== null && newHead.x === food.x && newHead.y === food.y;
            const bodyToCheck = ateFood ? currentSnake : currentSnake.slice(0, -1);
            const hitWall =
                newHead.x < 0 ||
                newHead.x >= BOARD_WIDTH ||
                newHead.y < 0 ||
                newHead.y >= BOARD_HEIGHT;
            const hitSelf = bodyToCheck.some(
                (segment) => segment.x === newHead.x && segment.y === newHead.y
            );

            if (hitWall || hitSelf) {
                setStatus("over");
                return;
            }

            const nextSnake = ateFood
                ? [newHead, ...currentSnake]
                : [newHead, ...currentSnake.slice(0, -1)];

            snakeRef.current = nextSnake;
            setSnake(nextSnake);

            if (ateFood) {
                const nextFood = getRandomFood(nextSnake);
                setFood(nextFood);
                setScore((previousScore) => previousScore + 1);
                if (!nextFood) setStatus("won");
            }
        }, TICK_MS);

        return () => clearInterval(interval);
    }, [direction, food, status]);

    const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
        const directions: Record<string, Position> = {
            ArrowUp: { x: 0, y: -1 },
            ArrowDown: { x: 0, y: 1 },
            ArrowLeft: { x: -1, y: 0 },
            ArrowRight: { x: 1, y: 0 },
        };
        const nextDirection = directions[event.key];

        if (!nextDirection || status === "over" || status === "won") return;
        event.preventDefault();

        const isReverse =
            nextDirection.x === -direction.x &&
            nextDirection.y === -direction.y;
        if (isReverse && snake.length > 1) return;

        setDirection(nextDirection);
        setStatus("running");
    };

    const restartGame = () => {
        const startingSnake = INITIAL_SNAKE.map((segment) => ({ ...segment }));
        snakeRef.current = startingSnake;
        setSnake(startingSnake);
        setDirection({ x: 0, y: 0 });
        setFood(INITIAL_FOOD);
        setScore(0);
        setStatus("ready");
        gameRef.current?.focus();
    };

    return (
        <div
            ref={gameRef}
            className="relative flex h-55 w-80 flex-col rounded-lg bg-[#071d3b] p-2 outline-none"
            onKeyDown={handleKeyDown}
            tabIndex={0}
            role="application"
            aria-label="Snake game. Use the arrow keys to move."
        >
            <div className="mb-1 flex justify-between text-xs text-green-200 border-b-1 border-blue-200">
                <span>Score: {score}</span>
                <span>Use arrow keys</span>
            </div>

            <div
                className="grid min-h-0 flex-1"
                style={{
                    gridTemplateColumns: `repeat(${BOARD_WIDTH}, minmax(0, 1fr))`,
                    gridTemplateRows: `repeat(${BOARD_HEIGHT}, minmax(0, 1fr))`,
                }}
            >
                {Array.from({ length: BOARD_WIDTH * BOARD_HEIGHT }, (_, index) => {
                    const x = index % BOARD_WIDTH;
                    const y = Math.floor(index / BOARD_WIDTH);
                    const isHead = snake[0]?.x === x && snake[0]?.y === y;
                    const isBody = snake.some((segment) => segment.x === x && segment.y === y);
                    const isFood = food?.x === x && food?.y === y;

                    return (
                        <span
                            key={`${x}-${y}`}
                            className={`flex items-center justify-center text-xs ${
                                isHead
                                    ? "font-bold text-yellow-300"
                                    : isBody
                                      ? "text-green-400"
                                      : isFood
                                        ? "text-red-400"
                                        : "text-green-800"
                            }`}
                        >
                            {isHead ? "●" : isBody ? "■" : isFood ? "◆" : "·"}
                        </span>
                    );
                })}
            </div>

            {status !== "running" && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 rounded-lg bg-black/70">
                    <p className="text-center text-sm font-bold text-blue-400">
                        {status === "ready"
                            ? "Press an arrow key to start"
                            : status === "won"
                              ? "You win!"
                              : "Game over"}
                    </p>
                    {status !== "ready" && (
                        <button
                            type="button"
                            onClick={restartGame}
                            className="rounded border border-blue-500 px-2 py-1 text-xs text-green-300 hover:bg-blue-900"
                        >
                            Play again
                        </button>
                    )}
                </div>
            )}
        </div>
    );
}
