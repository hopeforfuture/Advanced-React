import { useEffect, useRef, useState } from "react";

const TimerControl = () => {
  const [second, setSecond] = useState(0);
  const [running, setRunning] = useState(false);
  const intId = useRef(null);

  useEffect(() => {
    if (running) {
      intId.current = setInterval(() => {
        setSecond((prev) => prev + 1);
      }, 1000);
    } else {
      clearInterval(intId.current);
    }

    // Cleanup on unmount or when running changes
    return () => clearInterval(intId.current);
  }, [running]);

  const pauseTimer = () => {
    clearInterval(intId.current);
    setRunning(false);
  };

  const resetTimer = () => {
    clearInterval(intId.current);
    setSecond(0);
    setRunning(false);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Timer: {second}s</h2>
      <button className="btn" onClick={() => setRunning(true)}>
        Start
      </button>
      <br />
      <button className="btn" onClick={pauseTimer}>
        Pause
      </button>
      <br />
      <button className="btn" onClick={resetTimer}>
        Stop
      </button>
    </div>
  );
};

export default TimerControl;
