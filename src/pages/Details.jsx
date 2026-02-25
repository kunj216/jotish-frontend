import { useLocation, useNavigate } from "react-router-dom";
import { useRef, useState, useEffect } from "react";

export default function Details() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [cameraOn, setCameraOn] = useState(false);

  // 🔥 Proper camera lifecycle handling
  useEffect(() => {
    let stream;

    if (cameraOn) {
      navigator.mediaDevices
        .getUserMedia({
          video: {
            width: 640,
            height: 480,
          },
        })
        .then((mediaStream) => {
          stream = mediaStream;

          if (videoRef.current) {
            videoRef.current.srcObject = mediaStream;
            videoRef.current.play();
          }
        })
        .catch((err) => {
          console.error("Camera error:", err);
          alert("Camera not accessible");
        });
    }

    // Cleanup when component unmounts or cameraOff
    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [cameraOn]);

  const startCamera = () => {
    setCameraOn(true);
  };

  const capturePhoto = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;

    if (!video || !video.srcObject) {
      alert("Camera not setup properly");
      return;
    }

    const width = video.videoWidth;
    const height = video.videoHeight;

    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0, width, height);

    const imageData = canvas.toDataURL("image/jpeg", 0.8);

    // Stop camera after capture
    video.srcObject.getTracks().forEach((track) => track.stop());

    navigate("/photo", { state: imageData });
  };

  if (!state) {
    return (
      <div className="flex justify-center items-center h-screen">
        No data found
      </div>
    );
  }

  return (
    <div className="min-h-screenb p-6">
      <div className="max-w-4xl mx-auto bg-white p-6 rounded-2xl shadow-lg">
        <button
          onClick={() => navigate(-1)}
          className="mb-4 text-indigo-600 font-semibold"
        >
          ← Back
        </button>

        <h2 className="text-2xl font-bold mb-4">{state.name}</h2>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <p>
            <strong>Position:</strong> {state.position}
          </p>
          <p>
            <strong>City:</strong> {state.city}
          </p>
          <p>
            <strong>Salary:</strong> {state.salary}
          </p>
          <p>
            <strong>Joining Date:</strong> {state.joiningDate}
          </p>
        </div>

        {!cameraOn ? (
          <button
            onClick={startCamera}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
          >
            Start Camera
          </button>
        ) : (
          <div className="space-y-4">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="w-full h-80 object-cover rounded-lg bg-black"
            />

            <button
              onClick={capturePhoto}
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
            >
              Capture Photo
            </button>
          </div>
        )}

        <canvas ref={canvasRef} className="hidden" />
      </div>
    </div>
  );
}
