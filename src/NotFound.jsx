import { useEffect, useState } from "react";
import { DialGauge } from "./components/DialGauge";

// The red zone starts at 400, where HTTP errors start.
export default function NotFound() {
  const [status, setStatus] = useState(0);

  // Start at 0 so the needle swings up to 404.
  useEffect(() => {
    const timer = setTimeout(() => setStatus(404), 150);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="dashboard">
      <div className="gauges" aria-hidden="true">
        <DialGauge value={status} min={0} max={500} redline={400} majorSteps={5} unit="HTTP status" />
      </div>
      <h1>Page not found</h1>
      <p className="hint">There is nothing at this address.</p>
      <a className="button" href="/">Back to the gauges</a>
    </main>
  );
}
