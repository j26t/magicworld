import React, { useEffect, useRef, useState } from "react";
import SimplePeer from "simple-peer";

export default function VideoCall({ onBack }: { onBack: () => void }) {
    const localRef = useRef<HTMLVideoElement | null>(null);
    const remoteRef = useRef<HTMLVideoElement | null>(null);
    const peerRef = useRef<any>(null);
    const [stream, setStream] = useState<MediaStream | null>(null);

    useEffect(() => {
        (async () => {
            try {
                const s = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
                setStream(s);
                if (localRef.current) localRef.current.srcObject = s;
            } catch (e) {
                console.error("getUserMedia failed", e);
            }
        })();

        return () => {
            stream?.getTracks().forEach(t => t.stop());
            if (peerRef.current) peerRef.current.destroy();
        };
    }, []);

    // NOTE: You need a signaling server - below is a demo using manual copy/paste offer/answer (useful for local testing)
    const startAsCaller = () => {
        const p = new (SimplePeer as any)({ initiator: true, trickle: false, stream });
        p.on("signal", (data: any) => {
            // data is the SDP offer - in production send to server / remote peer
            console.log("offer (copy/paste):", JSON.stringify(data));
            alert("Offer generated — copy from console and send to other peer (or implement signaling).");
        });
        p.on("stream", (remoteStream: MediaStream) => {
            if (remoteRef.current) remoteRef.current.srcObject = remoteStream;
        });
        peerRef.current = p;
    };

    const answerWithOffer = () => {
        const offer = prompt("Paste remote offer JSON here:");
        if (!offer) return;
        const p = new (SimplePeer as any)({ initiator: false, trickle: false, stream });
        p.on("signal", (data: any) => {
            console.log("answer (paste back):", JSON.stringify(data));
            alert("Answer generated — paste back to remote peer.");
        });
        p.on("stream", (remoteStream: MediaStream) => {
            if (remoteRef.current) remoteRef.current.srcObject = remoteStream;
        });
        p.signal(JSON.parse(offer));
        peerRef.current = p;
    };

    return (
        <div style={{ maxWidth: 900, width: "100%", color: "#fff" }}>
            <button className="back-btn" onClick={onBack}>← Back</button>
            <h2>Video Call (demo)</h2>
            <div style={{ display: "flex", gap: 12 }}>
                <video ref={localRef} autoPlay muted playsInline style={{ width: 320, borderRadius: 12, background: "#000" }} />
                <video ref={remoteRef} autoPlay playsInline style={{ width: 320, borderRadius: 12, background: "#000" }} />
            </div>
            <div style={{ marginTop: 12 }}>
                <button onClick={startAsCaller} className="back-btn">Start call (generate offer)</button>
                <button onClick={answerWithOffer} className="back-btn" style={{ marginLeft: 8 }}>Answer (paste offer)</button>
            </div>
            <p style={{ marginTop: 12, opacity: 0.85 }}>
                This is a demo WebRTC flow using <code>simple-peer</code>. For real usage, implement a signaling server (Socket.io or Supabase Realtime) to exchange the offer/answer and ICE candidates automatically.
            </p>
        </div>
    );
}