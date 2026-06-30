import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { VideoManager } from '../../utils/VideoManager';

const BackgroundVideoLayer = () => {
  const location = useLocation();
  const [playlist, setPlaylist] = useState([]);
  const [playlistIndex, setPlaylistIndex] = useState(0);
  
  // Double buffer state
  const [activeBuffer, setActiveBuffer] = useState(0); // 0 or 1
  const [buffer0Path, setBuffer0Path] = useState('');
  const [buffer1Path, setBuffer1Path] = useState('');
  
  const video0Ref = useRef(null);
  const video1Ref = useRef(null);

  // Initialize playlist on mount
  useEffect(() => {
    const shuffled = VideoManager.getShuffledPlaylist();
    setPlaylist(shuffled);
    if (shuffled.length > 0) {
      setBuffer0Path(shuffled[0]);
      if (shuffled.length > 1) setBuffer1Path(shuffled[1]);
    }
  }, []);

  // When route changes, increment playlist index
  useEffect(() => {
    if (playlist.length > 0) {
      setPlaylistIndex((prev) => (prev + 1) % playlist.length);
    }
  }, [location.pathname]);

  // When playlistIndex changes, queue the next video into the inactive buffer
  useEffect(() => {
    if (playlist.length === 0) return;
    const path = playlist[playlistIndex];
    
    // Determine which buffer is inactive and set its path
    if (activeBuffer === 0) {
      if (buffer1Path !== path) setBuffer1Path(path);
      // Wait for it to load before switching activeBuffer
    } else {
      if (buffer0Path !== path) setBuffer0Path(path);
    }
  }, [playlistIndex, playlist]);

  const handleCanPlay = (bufferId) => {
    // If the inactive buffer is now ready to play, switch active buffer to it!
    if (activeBuffer === 0 && bufferId === 1) {
      setActiveBuffer(1);
      video1Ref.current?.play().catch(e => console.log('Auto-play blocked', e));
    } else if (activeBuffer === 1 && bufferId === 0) {
      setActiveBuffer(0);
      video0Ref.current?.play().catch(e => console.log('Auto-play blocked', e));
    }
  };

  const handleVideoEnded = () => {
    if (playlist.length > 0) {
      setPlaylistIndex((prev) => (prev + 1) % playlist.length);
    }
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-0 bg-[#0a0f18] overflow-hidden">
      
      {/* BUFFER 0 */}
      <video
        ref={video0Ref}
        src={buffer0Path}
        autoPlay={activeBuffer === 0}
        muted
        playsInline
        onCanPlay={() => handleCanPlay(0)}
        onEnded={handleVideoEnded}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-[1500ms] ease-in-out mix-blend-screen ${
          activeBuffer === 0 ? 'opacity-85' : 'opacity-0'
        }`}
      />

      {/* BUFFER 1 */}
      <video
        ref={video1Ref}
        src={buffer1Path}
        autoPlay={activeBuffer === 1}
        muted
        playsInline
        onCanPlay={() => handleCanPlay(1)}
        onEnded={handleVideoEnded}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-[1500ms] ease-in-out mix-blend-screen ${
          activeBuffer === 1 ? 'opacity-85' : 'opacity-0'
        }`}
      />

    </div>
  );
};

export default BackgroundVideoLayer;
