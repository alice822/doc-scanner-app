import { useState } from "react";
import { pdfToCanvas } from "../utils/pdfUtils";

export default function Upload({ onCanvasReady }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFile = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setError("");
    setLoading(true);

    try {
      if (file.type === "application/pdf") {
        const canvas = await pdfToCanvas(file);
        onCanvasReady(canvas, file.name);
      } else if (file.type.startsWith("image/")) {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement("canvas");
          canvas.width = img.width;
          canvas.height = img.height;
          canvas.getContext("2d").drawImage(img, 0, 0);
          onCanvasReady(canvas, file.name);
        };
        img.src = URL.createObjectURL(file);
      } else {
        throw new Error("Unsupported file type");
      }
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <input type="file" accept="image/*,application/pdf" onChange={handleFile} />
      {loading && <p>Processing...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}
