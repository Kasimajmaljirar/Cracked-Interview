import React, { useRef, useEffect, useState } from 'react';
import { Mic, MicOff, Video, VideoOff, XCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Interview = () => {
    const videoRef = useRef(null);
    const [isCameraOn, setIsCameraOn] = useState(true);
    const [isMicOn, setIsMicOn] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        startCamera();
        return () => stopCamera();
    }, []);

    const startCamera = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
            }
        } catch (err) {
            console.error("Error accessing camera:", err);
        }
    };

    const stopCamera = () => {
        if (videoRef.current && videoRef.current.srcObject) {
            const tracks = videoRef.current.srcObject.getTracks();
            tracks.forEach(track => track.stop());
        }
    };

    const toggleCamera = () => {
        if (videoRef.current && videoRef.current.srcObject) {
            const videoTrack = videoRef.current.srcObject.getVideoTracks()[0];
            videoTrack.enabled = !videoTrack.enabled;
            setIsCameraOn(videoTrack.enabled);
        }
    };

    const toggleMic = () => {
        if (videoRef.current && videoRef.current.srcObject) {
            const audioTrack = videoRef.current.srcObject.getAudioTracks()[0];
            audioTrack.enabled = !audioTrack.enabled;
            setIsMicOn(audioTrack.enabled);
        }
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '90vh', gap: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2>Live Interview Session</h2>
                <button
                    onClick={() => navigate('/')}
                    style={{ background: 'transparent', color: '#ff4444', border: '1px solid #ff4444' }}
                >
                    End Session
                </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', flex: 1 }}>
                {/* User View */}
                <div className="glass-panel" style={{ position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <video
                        ref={videoRef}
                        autoPlay
                        muted
                        playsInline
                        style={{ width: '100%', height: '100%', objectFit: 'cover', transform: 'scaleX(-1)' }}
                    />
                    {!isCameraOn && (
                        <div style={{ position: 'absolute', color: '#666' }}>Camera Off</div>
                    )}

                    <div style={{ position: 'absolute', bottom: '20px', left: '20px', background: 'rgba(0,0,0,0.6)', padding: '5px 10px', borderRadius: '8px' }}>
                        You (Candidate)
                    </div>

                    {/* Fake Face Analysis Overlay */}
                    <div style={{ position: 'absolute', top: '20px', right: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        <div style={{ background: 'rgba(0,255,0,0.2)', color: '#4ade80', padding: '5px 10px', borderRadius: '4px', fontSize: '0.8rem', border: '1px solid #4ade80' }}>
                            Confidence: 92%
                        </div>
                        <div style={{ background: 'rgba(0,0,0,0.5)', color: '#fff', padding: '5px 10px', borderRadius: '4px', fontSize: '0.8rem' }}>
                            Eye Contact: Good
                        </div>
                    </div>
                </div>

                {/* AI Interviewer View */}
                <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '2rem' }}>
                    <div style={{
                        width: '120px', height: '120px', borderRadius: '50%',
                        background: 'linear-gradient(135deg, #646cff, #9f44ff)',
                        marginBottom: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'center',
                        boxShadow: '0 0 30px rgba(100, 108, 255, 0.4)'
                    }}>
                        <span style={{ fontSize: '3rem' }}>AI</span>
                    </div>

                    <h3>Interviewer</h3>
                    <p style={{ color: '#aaa', textAlign: 'center', marginTop: '1rem', fontStyle: 'italic' }}>
                        "Tell me about a time you faced a challenge at work and how you overcame it."
                    </p>

                    <div style={{ marginTop: 'auto', width: '100%' }}>
                        <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '8px' }}>
                            <p style={{ fontSize: '0.8rem', color: '#666', marginBottom: '0.5rem' }}>TRANSCRIPT</p>
                            <p style={{ color: '#fff' }}>Listening...</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="glass-panel" style={{ padding: '1rem', display: 'flex', justifyContent: 'center', gap: '2rem' }}>
                <button onClick={toggleMic} style={{ borderRadius: '50%', width: '50px', height: '50px', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: isMicOn ? '#2a2a2a' : '#ff4444' }}>
                    {isMicOn ? <Mic /> : <MicOff />}
                </button>
                <button onClick={toggleCamera} style={{ borderRadius: '50%', width: '50px', height: '50px', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: isCameraOn ? '#2a2a2a' : '#ff4444' }}>
                    {isCameraOn ? <Video /> : <VideoOff />}
                </button>
            </div>
        </div>
    );
};

export default Interview;
