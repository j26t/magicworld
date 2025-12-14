import React, { useEffect, useRef, useState } from "react";
import SimplePeer from "simple-peer";

export default function VoiceCall({ onBack }: { onBack: () => void }) {
    const remoteRef = useRef<HTMLAudioElement | null>(null);
    const [stream, setStream] = useState<MediaStream | null>(null);
    const peerRef = useRef<any>(null);

    useEffect(() => {
        (async () => {
            try {
                const s = await navigator.mediaDevices.getUserMedia({ audio: true });
                setStream(s);
            } catch (e) { console.error(e); }
        })();
        return () => stream?.getTracks().forEach(t => t.stop());
    }, []);

    const startCaller = () => {
        const p = new (SimplePeer as any)({ initiator: true, trickle: false, stream });
        p.on("signal", (d: any) => { console.log("Offer", JSON.stringify(d)); alert("Offer created — copy from console"); });
        p.on("stream", (remoteStream: MediaStream) => { if (remoteRef.current) remoteRef.current.srcObject = remoteStream; });
        peerRef.current = p;
    };

    const answer = () => {
        const offer = prompt("Paste remote offer JSON:");
        if (!offer) return;
        const p = new (SimplePeer as any)({ initiator: false, trickle: false, stream });
        p.on("signal", (d: any) => { console.log("Answer", JSON.stringify(d)); alert("Answer generated — paste back"); });
        p.on("stream", (remoteStream: MediaStream) => { if (remoteRef.current) remoteRef.current.srcObject = remoteStream; });
        p.signal(JSON.parse(offer));
        peerRef.current = p;
    };

    return (
        <div>
            <button className="back-btn" onClick={onBack}>← Back</button>
            <h2>Voice Call (demo)</h2>
            <audio ref={remoteRef} autoPlay />
            <div style={{ marginTop: 12 }}>
                <button className="back-btn" onClick={startCaller}>Start (offer)</button>
                <button className="back-btn" onClick={answer} style={{ marginLeft: 8 }}>Answer (paste)</button>
            </div>
            <p style={{ opacity: 0.85 }}>Use a real signaling channel for full production behavior.</p>
        </div>
    );
}