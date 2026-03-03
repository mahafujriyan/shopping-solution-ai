"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Konva from "konva";
import { Image as KonvaImage, Layer, Stage, Transformer } from "react-konva";

function loadImageFromUrl(url) {
  return new Promise((resolve, reject) => {
    const image = new window.Image();
    image.crossOrigin = "anonymous";
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("Unable to load image."));
    image.src = url;
  });
}

export default function OutfitStudio() {
  const [userImage, setUserImage] = useState(null);
  const [dressImage, setDressImage] = useState(null);
  const [isRemovingBg, setIsRemovingBg] = useState(false);
  const [error, setError] = useState("");
  const [warning, setWarning] = useState("");
  const [selected, setSelected] = useState(false);
  const [canvasWidth, setCanvasWidth] = useState(360);
  const canvasHeight = useMemo(() => Math.round(canvasWidth * 1.25), [canvasWidth]);

  const [hue, setHue] = useState(0);
  const [saturation, setSaturation] = useState(0);
  const [luminance, setLuminance] = useState(0);

  const [dressTransform, setDressTransform] = useState({
    x: 80,
    y: 90,
    scaleX: 0.7,
    scaleY: 0.7,
  });

  const wrapperRef = useRef(null);
  const stageRef = useRef(null);
  const dressRef = useRef(null);
  const transformerRef = useRef(null);

  useEffect(() => {
    const updateSize = () => {
      if (!wrapperRef.current) return;
      const width = Math.max(280, Math.min(520, wrapperRef.current.offsetWidth));
      setCanvasWidth(width);
    };

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  useEffect(() => {
    if (!selected || !transformerRef.current || !dressRef.current) return;
    transformerRef.current.nodes([dressRef.current]);
    transformerRef.current.getLayer()?.batchDraw();
  }, [selected, dressImage]);

  useEffect(() => {
    const node = dressRef.current;
    if (!node || !dressImage) return;

    node.cache();
    node.getLayer()?.batchDraw();
  }, [dressImage, hue, saturation, luminance]);

  const onUserUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setError("");
    setWarning("");

    try {
      const objectUrl = URL.createObjectURL(file);
      const loadedImage = await loadImageFromUrl(objectUrl);
      setUserImage(loadedImage);
    } catch (uploadError) {
      setError(uploadError.message || "Unable to load user image.");
    }
  };

  const onDressUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setError("");
    setWarning("");
    setIsRemovingBg(true);

    try {
      const formData = new FormData();
      formData.append("image", file);

      const response = await fetch("/api/remove-bg", {
        method: "POST",
        body: formData,
      });

      const payload = await response.json();
      if (!response.ok || !payload.success) {
        throw new Error(payload.error || "Failed to remove background.");
      }

      const loadedImage = await loadImageFromUrl(payload.imageUrl);
      setDressImage(loadedImage);
      setSelected(true);
    } catch (uploadError) {
      try {
        const fallbackUrl = URL.createObjectURL(file);
        const fallbackImage = await loadImageFromUrl(fallbackUrl);
        setDressImage(fallbackImage);
        setSelected(true);
        setWarning(
          `Background removal failed. Showing original dress image. (${uploadError.message || "Unknown error"})`,
        );
      } catch {
        setError(uploadError.message || "Unexpected error while processing image.");
      }
    } finally {
      setIsRemovingBg(false);
    }
  };

  const onDownload = () => {
    if (!stageRef.current) return;

    setSelected(false);
    const dataUrl = stageRef.current.toDataURL({ pixelRatio: 2 });
    const link = document.createElement("a");
    link.download = `shopping-solution-preview-${Date.now()}.png`;
    link.href = dataUrl;
    link.click();
    setSelected(true);
  };

  return (
    <section className="grid gap-5 md:grid-cols-[minmax(0,360px)_minmax(0,1fr)]">
      <div className="rounded-2xl bg-white p-4 shadow-[0_8px_20px_rgba(0,0,0,0.08)] sm:p-5">
        <h2 className="text-lg font-semibold">Upload & Controls</h2>

        <div className="mt-4 space-y-4 text-sm">
          <label className="block">
            <span className="mb-1 block font-medium">Your Photo (JPG/PNG)</span>
            <input type="file" accept="image/png,image/jpeg" onChange={onUserUpload} />
          </label>

          <label className="block">
            <span className="mb-1 block font-medium">Dress Image (JPG/PNG)</span>
            <input type="file" accept="image/png,image/jpeg" onChange={onDressUpload} />
          </label>

          {isRemovingBg ? (
            <p className="rounded-xl bg-indigo-50 p-2 text-xs text-indigo-700">
              Processing dress image with remove.bg...
            </p>
          ) : null}

          {error ? (
            <p className="rounded-xl bg-red-50 p-2 text-xs text-red-700">{error}</p>
          ) : null}

          {warning ? (
            <p className="rounded-xl bg-amber-50 p-2 text-xs text-amber-700">{warning}</p>
          ) : null}

          <div className="space-y-3 rounded-xl border border-indigo-100 p-3">
            <label className="block">
              <span className="mb-1 block text-xs font-medium">Hue ({hue})</span>
              <input
                type="range"
                min={-180}
                max={180}
                value={hue}
                onChange={(e) => setHue(Number(e.target.value))}
              />
            </label>

            <label className="block">
              <span className="mb-1 block text-xs font-medium">
                Saturation ({saturation.toFixed(2)})
              </span>
              <input
                type="range"
                min={-1}
                max={1}
                step={0.01}
                value={saturation}
                onChange={(e) => setSaturation(Number(e.target.value))}
              />
            </label>

            <label className="block">
              <span className="mb-1 block text-xs font-medium">
                Lightness ({luminance.toFixed(2)})
              </span>
              <input
                type="range"
                min={-1}
                max={1}
                step={0.01}
                value={luminance}
                onChange={(e) => setLuminance(Number(e.target.value))}
              />
            </label>
          </div>

          <button
            type="button"
            onClick={onDownload}
            className="w-full rounded-xl bg-gradient-to-r from-[#4F46E5] to-[#9333EA] px-4 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40"
            disabled={!userImage && !dressImage}
          >
            Download Final Preview
          </button>
        </div>
      </div>

      <div className="rounded-2xl bg-white p-4 shadow-[0_8px_20px_rgba(0,0,0,0.08)] sm:p-5">
        <h2 className="mb-3 text-lg font-semibold">Preview Canvas</h2>
        <div
          ref={wrapperRef}
          className="mx-auto w-full max-w-[520px] overflow-hidden rounded-2xl border border-indigo-100 bg-[linear-gradient(145deg,#f8f7ff,#ffffff)]"
        >
          <Stage width={canvasWidth} height={canvasHeight} ref={stageRef}>
            <Layer>
              {userImage ? (
                <KonvaImage
                  image={userImage}
                  x={0}
                  y={0}
                  width={canvasWidth}
                  height={canvasHeight}
                  listening={false}
                />
              ) : null}

              {dressImage ? (
                <KonvaImage
                  image={dressImage}
                  x={dressTransform.x}
                  y={dressTransform.y}
                  draggable
                  scaleX={dressTransform.scaleX}
                  scaleY={dressTransform.scaleY}
                  onClick={() => setSelected(true)}
                  onTap={() => setSelected(true)}
                  onDragEnd={(event) => {
                    setDressTransform((prev) => ({
                      ...prev,
                      x: event.target.x(),
                      y: event.target.y(),
                    }));
                  }}
                  onTransformEnd={(event) => {
                    const node = event.target;
                    setDressTransform({
                      x: node.x(),
                      y: node.y(),
                      scaleX: node.scaleX(),
                      scaleY: node.scaleY(),
                    });
                  }}
                  ref={dressRef}
                  filters={[Konva.Filters.HSL]}
                  hue={hue}
                  saturation={saturation}
                  luminance={luminance}
                />
              ) : null}

              {selected && dressImage ? (
                <Transformer
                  ref={transformerRef}
                  rotateEnabled={false}
                  boundBoxFunc={(oldBox, newBox) => {
                    if (newBox.width < 35 || newBox.height < 35) return oldBox;
                    return newBox;
                  }}
                />
              ) : null}
            </Layer>
          </Stage>
        </div>

        {!userImage && !dressImage ? (
          <p className="mt-3 text-center text-xs text-gray-500">
            Upload both images to start building your outfit preview.
          </p>
        ) : null}
      </div>
    </section>
  );
}
