import { useEffect, useMemo, useRef, useState } from "react";

function clampInt(value, min, max) {
    const n = Number(value);
    if (!Number.isFinite(n)) return min;
    return Math.min(max, Math.max(min, Math.trunc(n)));
}

function formatTime(totalSeconds) {
    const s = Math.max(0, totalSeconds);

    const hh = Math.floor(s / 3600);
    const mm = Math.floor((s % 3600) / 60);
    const ss = s % 60;

    return `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}:${String(ss).padStart(2, "0")}`;
}

export default function CountdownTimer() {
    const [inputSeconds, setInputSeconds] = useState("60");
    const [secondsLeft, setSecondsLeft] = useState(0);
    const [isRunning, setIsRunning] = useState(false);
    const [initialSeconds, setInitialSeconds] = useState(0);

    const intervalRef = useRef(null);
    const safeInputValue = useMemo(() => {
        return clampInt(inputSeconds, 1, 9999999999);
    }, [inputSeconds]);

    const progress = useMemo(() => {
        if (initialSeconds <= 0) return 0;
        const done = initialSeconds - secondsLeft;
        return Math.min(100, Math.max(0, Math.round((done / initialSeconds) * 100)));
    }, [initialSeconds, secondsLeft]);

    useEffect(() => {
        if (!isRunning) return;

        intervalRef.current = setInterval(() => {
            setSecondsLeft((prev) => {
                if (prev <= 1) return 0;
                return prev - 1;
            });
        }, 1000);

        return () => {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        };
    }, [isRunning]);

    useEffect(() => {
        if (isRunning && secondsLeft === 0) {
            setIsRunning(false);
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
                intervalRef.current = null;
            }
        }
    }, [secondsLeft, isRunning]);

    function start() {
        const value = safeInputValue;
        setInitialSeconds(value);
        setSecondsLeft(value);
        setIsRunning(true);
    }

    function pause() {
        setIsRunning(false);
    }

    function resume() {
        if (secondsLeft > 0) setIsRunning(true);
    }

    function reset() {
        setIsRunning(false);
        setSecondsLeft(0);
        setInitialSeconds(0);
    }

    function applyFromInput() {
        const value = safeInputValue;
        setInitialSeconds(value);
        setSecondsLeft(value);
        setIsRunning(false);
    }

    const canStart = !isRunning && safeInputValue > 0;
    const canPause = isRunning;
    const canResume = !isRunning && secondsLeft > 0;
    const canReset = secondsLeft > 0 || initialSeconds > 0;

    return (
        <div className="card">
            <div className="row">
                <label className="label" htmlFor="seconds">
                    Время
                </label>
                <input
                    id="seconds"
                    className="input"
                    type="number"
                    min={1}
                    max={86400}
                    value={inputSeconds}
                    onChange={(e) => setInputSeconds(e.target.value)}
                    disabled={isRunning}
                />
                <button className="btn btn-ghost" onClick={applyFromInput} disabled={isRunning}>
                    Применить
                </button>
            </div>

            <div className="display">
                <div className="time">{formatTime(secondsLeft)}</div>
                <div className="hint">
                    {initialSeconds > 0 ? (
                        <span>Прогресс: {progress}%</span>
                    ) : (
                        <span></span>
                    )}
                </div>

                <div className="bar">
                    <div className="barFill" style={{ width: `${progress}%` }} />
                </div>
            </div>

            <div className="buttons">
                <button className="btn" onClick={start} disabled={!canStart}>
                    Старт
                </button>
                <button className="btn" onClick={pause} disabled={!canPause}>
                    Пауза
                </button>
                <button className="btn" onClick={resume} disabled={!canResume}>
                    Продолжить
                </button>
                <button className="btn btn-danger" onClick={reset} disabled={!canReset}>
                    Сброс
                </button>
            </div>

        </div>
    );
}
