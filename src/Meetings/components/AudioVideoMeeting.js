import React, { useState, useEffect, useRef, memo  } from 'react';
import { useSelector } from 'react-redux';
import AgoraRTC from 'agora-rtc-sdk-ng';
import { AgoraRTCProvider } from 'agora-rtc-react';
import MicIcon from '@mui/icons-material/Mic';
import MicOffIcon from '@mui/icons-material/MicOff';
import VideocamIcon from '@mui/icons-material/Videocam';
import VideocamOffIcon from '@mui/icons-material/VideocamOff';
import CallEndIcon from '@mui/icons-material/CallEnd';
import FlipCameraIosIcon from '@mui/icons-material/FlipCameraIos';
import { IconButton, Box, Button, Typography, MenuItem, Select, useMediaQuery  } from '@mui/material';
import { agoraConfig } from './AgoraConfig';
import CircularProgress from '@mui/material/CircularProgress';
import { useTheme } from '@mui/material/styles';
import VolumeUpIcon from '@mui/icons-material/VolumeUp';

const appId = agoraConfig?.appId;
const token = agoraConfig?.token;
const channelName = agoraConfig?.channelName;

const Meetings = memo(({title, duration, username, role}) => {
  const client = AgoraRTC.createClient({ mode: 'rtc', codec: 'vp8' });
  return (
    <AgoraRTCProvider client={client}>
      <MeetingComponent client={client} title={title} duration={duration} username={username} role={role}/>
    </AgoraRTCProvider>
  );
});

const MeetingComponent = ({ client, title, duration, username, role }) => {
  const [start, setStart] = useState(false);
  const [localTracks, setLocalTracks] = useState({ audio: null, video: null });
  const [remoteUsers, setRemoteUsers] = useState([]); 
  const [permissionsGranted, setPermissionsGranted] = useState(false);
  const [isAudioEnabled, setIsAudioEnabled] = useState(true);
  const [isVideoEnabled, setIsVideoEnabled] = useState(false);
  const [activeSpeaker, setActiveSpeaker] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [userNames, setUserNames] = useState({});
  const [remainingTime, setRemainingTime] = useState(duration * 60); // convert minutes to seconds
  const [hasJoined, setHasJoined] = useState(false);


  const [selectedMic, setSelectedMic] = useState('');
  const [selectedCamera, setSelectedCamera] = useState('');
  const [cameras, setCameras] = useState([]);
  const [microphones, setMicrophones] = useState([]);
  const [speakers, setSpeakers] = useState([]);
  const [selectedSpeaker, setSelectedSpeaker] = useState('');
  const [previewTrack, setPreviewTrack] = useState(null);

  const previewRef = useRef(null);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));

  useEffect(() => {
    let timer;
    if (start && hasJoined && remainingTime > 0) {
      timer = setInterval(() => {
        setRemainingTime((prevTime) => prevTime - 1);
      }, 1000);
    } else if (remainingTime === 0 && hasJoined) {
      if (role === 32) {
        endMeeting();
      }
    }
    return () => clearInterval(timer);
  }, [start, remainingTime, hasJoined]);
  
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const checkPermissions = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: title !== "Audio" });
      stream.getTracks().forEach((track) => track.stop());
      setPermissionsGranted(true);
    } catch (error) {
      console.error('Permissions denied:', error);
      setError(error?.toString());
      setPermissionsGranted(false);
    }
  };

  useEffect(() => {
    checkPermissions();
    getDevices();
    return () => {
      stopPreview();
      client.leave();
      if (localTracks.audio) {
        localTracks.audio.stop();
        localTracks.audio.close();
      }
      if (localTracks.video) {
        localTracks.video.stop();
        localTracks.video.close();
      }
      console.log('Agora client resources released');
    };
  }, []);

  const getDevices = async () => {
    const devices = await AgoraRTC.getDevices();
    const cameras = devices.filter((device) => device.kind === 'videoinput');
    const microphones = devices.filter((device) => device.kind === 'audioinput');
    const audioOutputs = devices.filter((device) => device.kind === 'audiooutput');

    setCameras(cameras);
    setMicrophones(microphones);
    setSpeakers(audioOutputs);

    if (cameras.length > 0) setSelectedCamera(cameras[0].deviceId);
    if (microphones.length > 0) setSelectedMic(microphones[0].deviceId);
    if (audioOutputs.length > 0) setSelectedSpeaker(audioOutputs[0].deviceId);
  };

  const startPreview = async (cameraId) => {
    try {
      // Stop existing preview if active
      if (previewTrack) {
        previewTrack.stop();
        previewTrack.close();
      }
  
      // Create a new preview track using the selected camera
      const track = await AgoraRTC.createCameraVideoTrack({ cameraId });
      setPreviewTrack(track);
      track.play(previewRef.current);
    } catch (error) {
      console.error("Error starting camera preview:", error);
    }
  };
  
  const stopPreview = () => {
    try {
      if (previewTrack) {
        previewTrack.stop();
        previewTrack.close();
        setPreviewTrack(null);
      }
    } catch (error) {
      console.error("Error stopping camera preview:", error);
    }
  };

  useEffect(() => {
    if (isVideoEnabled && selectedCamera) {
      startPreview(selectedCamera);
    } else {
      stopPreview();
    }
  }, [isVideoEnabled, selectedCamera]);

  console.log(client,"client");

  useEffect(() => {
    // Handle remote users joining
    const handleUserPublished = async (user, mediaType) => {
      await client.subscribe(user, mediaType);
      console.log(`Remote user published: ${user.uid}`);

      if(title === "Audio") {
        setRemoteUsers((prevUsers) => {
          // Check if user is already in the list to avoid duplicates
          const userExists = prevUsers.some((u) => u.uid === user.uid);
          if (userExists) return prevUsers;
    
          // Add user with video or audio-only indication
          return [...prevUsers, { ...user, isAudioOnly: mediaType === 'audio' }];
        });
      }
      else {
        if (mediaType === 'video') {
          setRemoteUsers((prevUsers) => [...prevUsers, user]);
        }
      }
      
      if (mediaType === 'audio') {
        user.audioTrack.play();
      }

      setUserNames((prev) => ({ ...prev, [user.uid]: user.uid }));
    };

    // Handle remote users leaving
    const handleUserUnpublished = (user, mediaType) => {
      console.log(`Remote user unpublished: ${user.uid}`);

      if (mediaType === 'video') {
        setRemoteUsers((prevUsers) => prevUsers.filter((u) => u.uid !== user.uid));
        setUserNames((prev) => {
          const updatedNames = { ...prev };
          delete updatedNames[user.uid];
          return updatedNames;
        });
      }
    };

    // Enable volume indicator to track active speakers
    client.enableAudioVolumeIndicator(); // Enables volume indication
    client.on('volume-indicator', (volumes) => {
      if (volumes.length) {
        const loudestUser = volumes.reduce((prev, curr) => (curr.level > prev.level ? curr : prev));
        setActiveSpeaker(loudestUser.uid); // Update active speaker based on highest volume
      }
    });

    // Register event handlers
    client.on('user-published', handleUserPublished);
    client.on('user-unpublished', handleUserUnpublished);

    return () => {
      // Unregister event handlers on cleanup
      client.off('user-published', handleUserPublished);
      client.off('user-unpublished', handleUserUnpublished);
      client.off('volume-indicator');
    };
  }, [client]);

  const startMeeting = async () => {
    if (!permissionsGranted) {
      alert('Please allow camera and microphone access to start the meeting.');
      return;
    }
  
    if (!appId || !channelName) {
      console.error('Invalid Agora configurations');
      return;
    }
  
    let microphoneTrack = null;
    let cameraTrack = null;
    setLoading(true);
  
    try {
      // Request only audio if the title is "Audio"
      if (title === "Audio") {
        const audioStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        audioStream.getTracks().forEach(track => track.stop()); // Stop the stream after permissions
        microphoneTrack = await AgoraRTC.createMicrophoneAudioTrack();
        setLocalTracks({ audio: microphoneTrack, video: null });
      } else {
        // Request both audio and video streams
        const mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true, video: true });
        mediaStream.getTracks().forEach(track => track.stop());
        [microphoneTrack, cameraTrack] = await AgoraRTC.createMicrophoneAndCameraTracks();
        setLocalTracks({ audio: microphoneTrack, video: cameraTrack });
      }
  
      // Attempt to join the channel
      const localUserName = username || 'Local User';
      try {
        await client.join(appId, channelName, token, localUserName);
        console.log('Joined channel successfully!');
  
        // Store the local user name after a successful join
        setUserNames(prev => ({ ...prev, [client.uid]: localUserName }));
  
        // Publish local tracks after successful join
        if (title !== "Audio" && cameraTrack) {
          await client.publish([microphoneTrack, cameraTrack]);
        } else {
          await client.publish([microphoneTrack]);
        }
  
        setStart(true);
        setLoading(false);
        setHasJoined(true);
        setIsVideoEnabled(true);
        console.log('Meeting started!');
      } catch (joinError) {
        console.error('Failed to join the channel:', joinError);
        setLoading(false);
        setError("Failed to join the channel. Please check your token or network connection.");
  
        // Stop and close Agora tracks if join fails
        if (microphoneTrack) {
          microphoneTrack.stop();
          microphoneTrack.close();
        }
        if (cameraTrack) {
          cameraTrack.stop();
          cameraTrack.close();
        }
  
        // Force stop any lingering media stream tracks
        setTimeout(async () => {
          try {
            const stopStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
            stopStream.getTracks().forEach(track => track.stop());
            console.log('Camera and mic fully released after join failure');
          } catch (err) {
            console.error('Error during aggressive cleanup after join failure:', err);
          }
        }, 500);
  
        // Reset local tracks and media stream
        setLocalTracks({ audio: null, video: null });
  
        return; // Exit the function after handling join failure
      }
    } catch (error) {
      console.error('Error starting meeting:', error);
      setError(error?.toString());
      setLoading(false);
    }
  };

  const endMeeting = async () => {
    try {
      setLoading(true);
      // Only try to unpublish and leave if the user has joined
      if (hasJoined) {
        if (localTracks.audio) {
          await client.unpublish(localTracks.audio);
          localTracks.audio.stop();
          localTracks.audio.close();
        }
        if (localTracks.video) {
          await client.unpublish(localTracks.video);
          localTracks.video.stop();
          localTracks.video.close();
        }

        await client.leave();
      }

      setLoading(false);
      setStart(false);
      setHasJoined(false);
      setIsAudioEnabled(true);
      setIsVideoEnabled(false);
      setRemainingTime(duration * 60);
      setRemoteUsers([]);
      setUserNames({});
      stopPreview();
      console.log('Meeting ended');
    } catch (error) {
      console.error('Error ending meeting:', error);
      setError(error?.toString());
      setLoading(false);
    }
  };
  
  const toggleMic = async () => {
    if (localTracks.audio) {
      const newState = !isAudioEnabled;
      await localTracks.audio.setEnabled(newState);
      console.log(`Microphone ${newState ? 'unmuted' : 'muted'}`);
      setIsAudioEnabled(newState);
    }
  };

  const toggleVideo = async () => {
    if (localTracks.video) {
      const newState = !isVideoEnabled;
      await localTracks.video.setEnabled(newState);
      console.log(`Video ${newState ? 'enabled' : 'disabled'}`);
      setIsVideoEnabled(newState);
    }
  };

  const flipCamera = async () => {
    try {
      if (localTracks.video) {
        // Get the list of video input devices (cameras)
        const devices = await AgoraRTC.getCameras();
        console.log(devices, "Available devices");
  
        if (devices.length > 1) {
          // Detect if running on a mobile device
          const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  
          let frontCamera, backCamera;
  
          if (isMobile) {
            // Identify front and back cameras using the label
            frontCamera = devices.find((device) =>
              device.label.toLowerCase().includes("front")
            );
            backCamera = devices.find((device) =>
              device.label.toLowerCase().includes("back")
            );
          } else {
            // Assume the first device is front and the second is back for web
            frontCamera = devices[0];
            backCamera = devices[1];
          }
  
          // Get the current device ID of the video track
          const currentDeviceId = localTracks.video._deviceName;
  
          let nextDevice;
  
          if (currentDeviceId === frontCamera?.label) {
            console.log("Switching to back camera");
            nextDevice = backCamera || devices[1];
          } else if (currentDeviceId === backCamera?.label) {
            console.log("Switching to front camera");
            nextDevice = frontCamera || devices[0];
          } else {
            console.warn("Current device not recognized, cycling to the next device.");
            const currentIndex = devices.findIndex(
              (device) => device.label === currentDeviceId
            );
            nextDevice = devices[(currentIndex + 1) % devices.length];
          }
  
          if (!nextDevice) {
            console.error("Could not find the next device to switch to.");
            return;
          }
  
          // Stop the current video track
          await localTracks.video.stop();
          await localTracks.video.close();
  
          // Create a new video track with the selected device
          const newVideoTrack = await AgoraRTC.createCameraVideoTrack({
            cameraId: nextDevice.deviceId,
          });
  
          // Update the localTracks state with the new track
          setLocalTracks((prev) => ({ ...prev, video: newVideoTrack }));
  
          // Unpublish the current video track and publish the new one
          await client.unpublish(localTracks.video);
          await client.publish(newVideoTrack);
  
          console.log(`Switched to camera: ${nextDevice.label}`);
        } else {
          console.warn("Not enough devices to switch cameras.");
        }
      } else {
        console.warn("No video track found to flip.");
      }
    } catch (error) {
      console.error("Error flipping camera:", error);
    }
  }; 
  
  const containerStyle = (isActive) => ({
    position: 'relative',
    width: isMobile ? '100%' : '45%',
    height: isMobile ? 'calc(100vh / 3 - 40px)' : '400px',
    backgroundColor: '#000',
    border: isActive ? '2px solid #099dfd' : '2px solid #222',
    borderRadius: '4px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  });

  const togglePreCamera = () => {
    setIsVideoEnabled((prev) => !prev);
    document.title = isVideoEnabled ? "Meeting (Camera Off)" : "Meeting (Camera On)";
  };

  const togglePreMic = () => {
    setIsAudioEnabled((prev) => !prev);
    document.title = isAudioEnabled ? "Meeting (Mic Off)" : "Meeting (Mic On)";
  };

  return (
    <Box sx={{ 
      backgroundColor: !start ? '#fff' : "#000", 
      padding: '20px', 
      height: isMobile && start ? 'auto' : '100vh',
      overflow: 'hidden',
      marginTop: '-64px', 
      // paddingTop: '70px' 
    }}>
      {error && <Box color="red" mb={2}>{error}</Box>}
      
      {start && role === 32 && (
        <Typography variant="h6" color="white" align="center" sx={{ position: "relative", top: "66px" }}>
          Time Remaining: {formatTime(remainingTime)}
        </Typography>
      )}

      {!start && (
          <Box
            display="flex"
            flexDirection={{ xs: 'column', md: 'row' }}
            justifyContent="center"
            alignItems="center"
            height="100%"
            sx={{
              width: { xs: '100%', md: '1200px' },
              margin: '0 auto',
              gap: { xs: '20px', md: '30px' },
            }}
          >
            {/* Left side - Camera preview and controls */}
            <Box
              display="flex"
              flexDirection="column"
              alignItems="center"
              sx={{
                width: { xs: '90%', md: '65%' },
                mb: { xs: 3, md: 0 },
              }}
            >
              {/* Video Preview and Controls */}
              <Box
                sx={{
                  position: 'relative',
                  width: '100%',
                  height: { xs: '250px', md: '400px' },
                  backgroundColor: 'rgb(32,33,36)',
                  borderRadius: '8px',
                  boxShadow: '0 1px 2px 0 rgba(60,64,67,.3),0 1px 3px 1px rgba(60,64,67,.15)',
                }}
              >
                <div ref={previewRef} style={{ width: '100%', height: '100%' }}></div>

                {/* Camera and Mic Toggle Icons */}
                <Box
                  sx={{
                    position: 'absolute',
                    bottom: '10px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    display: 'flex',
                    gap: '15px',
                  }}
                >
                  <IconButton
                    disabled={!permissionsGranted}
                    onClick={togglePreMic}
                    sx={{
                      color: isAudioEnabled ? '#fff' : '#fff',
                      backgroundColor: isAudioEnabled ? '#777' : 'rgb(234,67,53)',
                      width: { xs: '40px', md: '50px' },
                      height: { xs: '40px', md: '50px' },
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      '&:hover': {
                        backgroundColor: isAudioEnabled ? '#555' : 'rgb(234,67,53)',
                      },
                    }}
                  >
                    {isAudioEnabled ? <MicIcon /> : <MicOffIcon />}
                  </IconButton>
                  {title === "Video" && (
                    <IconButton
                      disabled={!permissionsGranted}
                      onClick={togglePreCamera}
                      sx={{
                        color: isVideoEnabled ? '#fff' : '#fff',
                        backgroundColor: isVideoEnabled ? '#777' : 'rgb(234,67,53)',
                        width: { xs: '40px', md: '50px' },
                        height: { xs: '40px', md: '50px' },
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        '&:hover': {
                          backgroundColor: isVideoEnabled ? '#555' : 'rgb(234,67,53)',
                        },
                      }}
                    >
                      {isVideoEnabled ? <VideocamIcon /> : <VideocamOffIcon />}
                    </IconButton>
                  )}
                </Box>
              </Box>

              {/* Preview Section */}
              <Box sx={{ display: { xs: 'block', sm: 'flex', md: 'flex' }, alignItems: 'center', marginTop: 2, width: '90%' }}>
                {/* Microphone Selection */}
                <Select
                  value={selectedMic}
                  onChange={(e) => setSelectedMic(e.target.value)}
                  size="small"
                  sx={{
                    marginRight: 2,
                    minWidth: '30%',
                    fontSize: '0.875rem',
                    width: { xs: '100%', sm: '120px', md: '150px' },
                    '& .MuiSelect-select': {
                      display: 'flex',
                      alignItems: 'center',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    },
                    '& .MuiSelect-icon': {
                      backgroundColor: '#fff',
                      borderRadius: '50%',
                      padding: '2px',
                      right: '0px',
                    },
                  }}
                  MenuProps={{
                    PaperProps: {
                      style: {
                        maxHeight: 200,
                        overflow: 'auto',
                      },
                    },
                    anchorOrigin: {
                      vertical: 'bottom',
                      horizontal: 'left',
                    },
                    transformOrigin: {
                      vertical: 'top',
                      horizontal: 'left',
                    },
                  }}
                  disabled={!permissionsGranted}
                  renderValue={(value) => {
                    const selected = microphones.find((mic) => mic.deviceId === value);
                    return (
                      <Box display="flex" alignItems="center">
                        <MicIcon sx={{ marginRight: "5px", fontSize: "18px" }} />
                        {selected?.label || 'Microphone'}
                      </Box>
                    );
                  }}
                >
                  {microphones.map((mic) => (
                    <MenuItem key={mic.deviceId} value={mic.deviceId} sx={{ fontSize: '0.875rem' }}>
                      {mic.label || 'Microphone'}
                    </MenuItem>
                  ))}
                </Select>

                {/* Speaker Selection */}
                <Select
                  value={selectedSpeaker}
                  onChange={(e) => setSelectedSpeaker(e.target.value)}
                  size="small"
                  sx={{
                    marginRight: 2,
                    marginTop: { xs: 1 },
                    marginBottom: { xs: 1 },
                    minWidth: '30%',
                    fontSize: '0.875rem',
                    width: { xs: '100%', sm: '120px', md: '150px' },
                    '& .MuiSelect-select': {
                      display: 'flex',
                      alignItems: 'center',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    },
                    '& .MuiSelect-icon': {
                      backgroundColor: '#fff',
                      borderRadius: '50%',
                      padding: '2px',
                      right: '0px',
                    },
                  }}
                  MenuProps={{
                    PaperProps: {
                      style: {
                        maxHeight: 200,
                        overflow: 'auto',
                      },
                    },
                    anchorOrigin: {
                      vertical: 'bottom',
                      horizontal: 'left',
                    },
                    transformOrigin: {
                      vertical: 'top',
                      horizontal: 'left',
                    },
                  }}
                  disabled={!permissionsGranted}
                  renderValue={(value) => {
                    const selected = speakers.find((speaker) => speaker.deviceId === value);
                    return (
                      <Box display="flex" alignItems="center">
                        <VolumeUpIcon sx={{ marginRight: "5px", fontSize: "18px" }} />
                        {selected?.label || 'Speaker'}
                      </Box>
                    );
                  }}
                >
                  {speakers.map((speaker) => (
                    <MenuItem key={speaker.deviceId} value={speaker.deviceId} sx={{ fontSize: '0.875rem' }}>
                      {speaker.label || 'Speaker'}
                    </MenuItem>
                  ))}
                </Select>

                {/* Camera Selection (if Video) */}
                {title === "Video" && (
                  <Select
                    value={selectedCamera}
                    onChange={(e) => setSelectedCamera(e.target.value)}
                    size="small"
                    sx={{
                      minWidth: '30%',
                      fontSize: '0.875rem',
                      width: { xs: '100%', sm: '120px', md: '150px' },
                      '& .MuiSelect-select': {
                        display: 'flex',
                        alignItems: 'center',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      },
                      '& .MuiSelect-icon': {
                        backgroundColor: '#fff',
                        borderRadius: '50%',
                        padding: '2px',
                        right: '0px',
                      },
                    }}
                    MenuProps={{
                      PaperProps: {
                        style: {
                          maxHeight: 200,
                          overflow: 'auto',
                        },
                      },
                      anchorOrigin: {
                        vertical: 'bottom',
                        horizontal: 'left',
                      },
                      transformOrigin: {
                        vertical: 'top',
                        horizontal: 'left',
                      },
                    }}
                    disabled={!permissionsGranted}
                    renderValue={(value) => {
                      const selected = cameras.find((camera) => camera.deviceId === value);
                      return (
                        <Box display="flex" alignItems="center">
                          <VideocamIcon sx={{ marginRight: "5px", fontSize: "18px" }} />
                          {selected?.label || 'Camera'}
                        </Box>
                      );
                    }}
                  >
                    {cameras.map((camera) => (
                      <MenuItem key={camera.deviceId} value={camera.deviceId} sx={{ fontSize: '0.875rem' }}>
                        {camera.label || 'Camera'}
                      </MenuItem>
                    ))}
                  </Select>
                )}
              </Box>

            </Box>

            {/* Right side - Join Meeting button */}
            <Box
              display="flex"
              flexDirection="column"
              alignItems="center"
              sx={{
                width: { xs: '90%', md: '35%' },
                textAlign: 'center',
              }}
            >
              <Typography variant="h6" sx={{ mb: 1 }}>
                {title === "Video" ? "Video Meeting" : "Audio Meeting"}
              </Typography>
              <Typography variant="h6" sx={{ mb: 2 }}>
                Ready to Join {username}?
              </Typography>
              <Button
                variant="contained"
                onClick={startMeeting}
                disabled={!permissionsGranted || loading}
                sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}
              >
                {loading ? <CircularProgress size={24} color="inherit" /> : 'Join Meeting'}
              </Button>
            </Box>
          </Box>
        )}

      {start && (
        <Box
          display="flex"
          flexDirection="column"
          justifyContent="center"
          alignItems="center"
          height="100vh"
          sx={{ backgroundColor: '#000', padding: isMobile ? '10px' : '20px' }}
        >
          <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            gap="10px"
            flexWrap="wrap"
            sx={{
              width: '100%',
              flexDirection: isMobile || isTablet ? 'column' : 'row',
              // height: '100%',
            }}
          >
            {/* Local User Video */}
            <div style={containerStyle(activeSpeaker === client.uid)}>
              {start && localTracks.video && title !== 'Audio' ? (
                <>
                  <VideoPlayer track={localTracks.video} />
                  <div
                    style={{
                      position: 'absolute',
                      bottom: '10px',
                      left: '10px',
                      color: '#fff',
                      backgroundColor: '#222',
                      padding: '0 4px',
                      borderRadius: '4px',
                    }}
                  >
                    {userNames[client.uid] || 'Local User'}
                  </div>
                </>
              ) : (
                <MicIcon style={{ fontSize: '100px', color: '#fff' }} />
              )}
            </div>

            {/* Remote Users */}
            {start &&
              remoteUsers.map((user) => (
                <div key={user.uid} style={containerStyle(activeSpeaker === user.uid)}>
                  {user.videoTrack ? (
                    <>
                      <VideoPlayer track={user.videoTrack} />
                      <div
                        style={{
                          position: 'absolute',
                          bottom: '10px',
                          left: '10px',
                          color: '#fff',
                        }}
                      >
                        {userNames[user.uid] || `User ${user.uid}`}
                      </div>
                    </>
                  ) : (
                    <div
                      style={{
                        position: 'absolute',
                        bottom: '10px',
                        left: '10px',
                        color: '#fff',
                        backgroundColor: '#222',
                        padding: '0 4px',
                        borderRadius: '4px',
                      }}
                    >
                      {userNames[user.uid] || `User ${user.uid}`}
                    </div>
                  )}
                </div>
              ))}
          </Box>

          {/* Controls */}
          <Box
            display="flex"
            justifyContent="center"
            gap={isMobile ? '10px' : '20px'}
            mt={2}
            sx={{ width: isMobile ? '100%' : 'auto' }}
          >
            {start && (
              <>
                <IconButton
                  onClick={toggleMic}
                  sx={{
                    backgroundColor: '#333',
                    color: isAudioEnabled ? '#fff' : '#999',
                    borderRadius: '50%',
                    width: isMobile ? '40px' : '50px',
                    height: isMobile ? '40px' : '50px',
                    '&:hover': { backgroundColor: '#444' },
                  }}
                >
                  {isAudioEnabled ? <MicIcon /> : <MicOffIcon />}
                </IconButton>
                {title !== 'Audio' && (
                  <>
                    <IconButton
                      onClick={toggleVideo}
                      sx={{
                        backgroundColor: '#333',
                        color: isVideoEnabled ? '#fff' : '#999',
                        borderRadius: '50%',
                        width: isMobile ? '40px' : '50px',
                        height: isMobile ? '40px' : '50px',
                        '&:hover': { backgroundColor: '#444' },
                      }}
                    >
                      {isVideoEnabled ? <VideocamIcon /> : <VideocamOffIcon />}
                    </IconButton>
                    <IconButton
                      onClick={flipCamera}
                      sx={{
                        backgroundColor: '#333',
                        color: '#fff',
                        borderRadius: '50%',
                        width: isMobile ? '40px' : '50px',
                        height: isMobile ? '40px' : '50px',
                        '&:hover': { backgroundColor: '#444' },
                      }}
                    >
                      <FlipCameraIosIcon />
                    </IconButton>
                  </>
                )}
                <IconButton
                  onClick={endMeeting}
                  sx={{
                    backgroundColor: '#e53935',
                    color: '#fff',
                    borderRadius: '50%',
                    width: isMobile ? '40px' : '50px',
                    height: isMobile ? '40px' : '50px',
                    '&:hover': { backgroundColor: '#d32f2f' },
                  }}
                >
                  <CallEndIcon />
                </IconButton>
              </>
            )}
          </Box>
        </Box>
      )}

    </Box>
  );
};

const VideoPlayer = ({ track }) => {
  const ref = useRef();
  useEffect(() => {
    if (track && ref.current) {
      track.play(ref.current);
    }
    return () => {
      if (track) track.stop();
    };
  }, [track]);
  return <div ref={ref} style={{ width: '100%', height: '100%', borderRadius: '4px' }}></div>;
};

export default Meetings;