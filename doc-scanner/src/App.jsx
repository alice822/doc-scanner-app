import { useState } from "react";
import Upload from "./components/Upload";
import { autoCrop } from "./utils/autoCrop";

export default function App() {
  const [originalCanvas, setOriginalCanvas] = useState(null);
  const [processedCanvas, setProcessedCanvas] = useState(null);
  const [warning, setWarning] = useState(false);
  const [filename, setFilename] = useState("");

  const handleCanvasReady = (canvas, name) => {
    setOriginalCanvas(canvas);
    setFilename(name);

    // Run auto-crop
    const result = autoCrop(canvas);
    setProcessedCanvas(result.canvas);
    setWarning(result.warning);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Document Scanner</h1>

      <Upload onCanvasReady={handleCanvasReady} />

      {originalCanvas && processedCanvas && (
        <div style={{ display: "flex", gap: 30, marginTop: 20 }}>
          <div>
            <h3>Before</h3>
            <img
              src={originalCanvas.toDataURL()}
              width="300"
              alt="Original"
            />
          </div>

          <div>
            <h3>After</h3>
            <img
              src={processedCanvas.toDataURL()}
              width="300"
              alt="Processed"
            />
            {warning && (
              <p style={{ color: "orange" }}>
                Auto-crop uncertain, showing best guess
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
