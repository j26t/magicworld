import React, { useEffect, useRef, useState } from "react";

export default function Recorder({ onBack }: { onBack: () => void }) {
    const [recording, setRecording] = useState(false);
    const [audioURL, setAudioURL] = useState<string | null>(null);
    const mediaRef = useRef<MediaRecorder | null>(null);
    const chunksRef = useRef<Blob[]>([]);

    const start = async () => {
        const s = await navigator.mediaDevices.getUserMedia({ audio: true });
        const mr = new MediaRecorder(s);
        mediaRef.current = mr;
        chunksRef.current = [];

        mr.ondataavailable = e => chunksRef.current.push(e.data);
        mr.onstop = () => {
            const blob = new Blob(chunksRef.current, { type: "audio/webm" });
            setAudioURL(URL.createObjectURL(blob));
        };
        mr.start();
        setRecording(true);
    };

    const stop = () => {
        mediaRef.current?.stop();
        setRecording(false);
    };

    const send = () => {
        if (!audioURL) return;
        // Example: upload the blob to your server or Supabase storage
        alert("Send function placeholder — upload the recorded blob to your backend.");
    };

    return (
        <div>
            <button className="back-btn" onClick={onBack}>← Back</button>
            <h2>Record Voice Note</h2>

            <div style={{ marginTop: 12 }}>
                {!recording && <button className="back-btn" onClick={start}>Start Recording</button>}
                {recording && <button className="back-btn" onClick={stop}>Stop Recording</button>}
            </div>

            {audioURL && (
                <div style={{ marginTop: 12 }}>
                    <audio controls src={audioURL} />
                    <div style={{ marginTop: 8 }}>
                        <button className="back-btn" onClick={send}>Send</button>
                        <button className="back-btn" onClick={() => { setAudioURL(null); }}>Delete</button>
                    </div>
                </div>
            )}
        </div>
    );
}