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
import { toast } from 'react-toastify';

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

  const [connectionState, setConnectionState] = useState("CONNECTED");
  const [reconnectMessage, setReconnectMessage] = useState("");
  const [remoteErrors, setRemoteErrors] = useState({});
  
  const previewRef = useRef(null);
  const detectOrientation = () => window.innerHeight > window.innerWidth;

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
      if (role === "User") {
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
  
      // Ensure the ref is set before proceeding
      if (!previewRef.current) {
        console.error("Preview container is not ready yet.");
        return;
      }
  
      // Create a new preview track using the selected camera
      const track = await AgoraRTC.createCameraVideoTrack({ cameraId });
      setPreviewTrack(track);
  
      // Safeguard against null ref
      if (previewRef.current) {
        track.play(previewRef.current);
      } else {
        console.warn("Preview ref is null, skipping playback.");
      }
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

  const updateResolution = async () => {
    if (localTracks.video) {
      const isPortrait = detectOrientation();

      try {
        await localTracks.video.setEncoderConfiguration({
          width: isPortrait ? 720 : 1280,
          height: isPortrait ? 1280 : 720,
          frameRate: 30,
          orientationMode: isPortrait ? 'fixedPortrait' : 'fixedLandscape',
        });
        console.log('Resolution dynamically updated:', isPortrait ? 'Portrait' : 'Landscape');
      } catch (error) {
        console.error('Error updating resolution:', error);
      }
    }
  };

  useEffect(() => {
    if (isVideoEnabled && selectedCamera) {
      if (previewRef.current) {
        startPreview(selectedCamera);
      } else {
        console.warn("Preview container is not ready. Skipping preview start.");
      }
    } else {
      stopPreview();
    }
  }, [isVideoEnabled, selectedCamera]);

  useEffect(() => {
    const handleUserJoined = (user) => {
      console.warn(`Remote user joined: ${user.uid}`);
      const userName = userNames[user.uid] || `User ${user.uid}`;
      toast.success(`${userName} has joined the meeting.`, {
        position: toast.POSITION.TOP_RIGHT,
        autoClose: 4000,
      });
      setRemoteUsers((prevUsers) => {
        const userExists = prevUsers.some((u) => u.uid === user.uid);
        if (userExists) return prevUsers;
        return [...prevUsers, { ...user, isAudioOnly: true }];
      });
      setUserNames((prev) => ({ ...prev, [user.uid]: user.uid }));
    };
  
    const handleUserPublished = async (user, mediaType) => {
      await client.subscribe(user, mediaType);
      console.warn(`Remote user published: ${user.uid}`);
  
      setRemoteUsers((prevUsers) => {
        const existingUser = prevUsers.find((u) => u.uid === user.uid);
        if (existingUser) {
          return prevUsers.map((u) =>
            u.uid === user.uid ? { ...u, [mediaType + 'Track']: user[mediaType + 'Track'] } : u
          );
        }
        return [...prevUsers, { ...user, [mediaType + 'Track']: user[mediaType + 'Track'] }];
      });
  
     // Play the audio if it's available
      if (mediaType === 'audio' && user.audioTrack) {
        user.audioTrack.play();
      }
    };
  
    const handleUserUnpublished = (user, mediaType) => {
      console.warn(`Remote user unpublished: ${user.uid}`);
      setRemoteUsers((prevUsers) =>
        prevUsers.map((u) =>
          u.uid === user.uid ? { ...u, [mediaType + 'Track']: null } : u
        )
      );
    };
  
    const handleUserLeft = (user) => {
      console.warn(`Remote user left: ${user.uid}`);
      const userName = userNames[user.uid] || `User ${user.uid}`;
      toast.info(`${userName} has left the meeting.`, {
        position: toast.POSITION.TOP_RIGHT,
        autoClose: 4000,
      });
      setRemoteUsers((prevUsers) => prevUsers.filter((u) => u.uid !== user.uid));
      setUserNames((prev) => {
        const updatedNames = { ...prev };
        delete updatedNames[user.uid];
        return updatedNames;
      });
    };
  
    const handleConnectionStateChange = (curState, prevState) => {
      console.warn(`Connection state changed from ${prevState} to ${curState}`);
      setConnectionState(curState);
  
      if (curState === 'DISCONNECTED' || curState === 'RECONNECTING') {
        setReconnectMessage('You lost your network connection. Trying to reconnect...');
        // Stop tracks only if they exist
        if (localTracks.audio) localTracks.audio.setEnabled(false).catch(console.error);
        if (localTracks.video) localTracks.video.setEnabled(false).catch(console.error);
      } else if (curState === 'CONNECTED') {
        setReconnectMessage('');
        // Re-enable tracks only if they exist
        if (localTracks.audio) localTracks.audio.setEnabled(isAudioEnabled).catch(console.error);
        if (localTracks.video) localTracks.video.setEnabled(isVideoEnabled).catch(console.error);
      }
    };
  
    const handleRemoteUserConnectionStateChange = (state, user) => {
      const userId = user?.uid || user?.name || 'User';
      console.warn(`Remote user ${userId} connection state: ${state}`);
  
      if (state === 'DISCONNECTED') {
        setRemoteErrors((prevErrors) => ({
          ...prevErrors,
          [userId]: 'Network issue detected.',
        }));
      } else if (state === 'CONNECTED') {
        setRemoteErrors((prevErrors) => {
          const updatedErrors = { ...prevErrors };
          delete updatedErrors[userId];
          return updatedErrors;
        });
      }
    };

    const handleVolumeIndicator = (volumes) => {
      console.warn(volumes, "volumes"); // Log volumes for debugging
      console.warn(remoteUsers, "remoteUsers"); // Log remoteUsers for debugging
    
      if (volumes.length > 0) {
        // Filter volumes to include both local and remote users with an active audio track
        const filteredVolumes = volumes.filter((user) => {
          const isLocalUser = user.uid === client.uid; // Check if it's the local user
          const remoteUser = remoteUsers.find((u) => u.uid === user.uid);
    
          // For local user, check if their audioTrack exists and is enabled
          if (isLocalUser) {
            return localTracks.audio && localTracks.audio.enabled;
          }
    
          // For remote users, check if their audioTrack exists and if it's playing
          if (remoteUser && remoteUser.audioTrack) {
            return true;
          }
    
          return false; // Return false if no valid audioTrack
        });
    
        console.warn(filteredVolumes, "filteredVolumes");
    
        if (filteredVolumes.length > 0) {
          // Find the user with the loudest volume
          const loudestUser = filteredVolumes.reduce((prev, curr) =>
            curr.level > prev.level ? curr : prev
          );
          console.warn(`Active speaker: ${loudestUser.uid}, Volume level: ${loudestUser.level}`);
          setActiveSpeaker(loudestUser.uid); // Update active speaker
        } else {
          console.warn("No active speaker, all mics are off.");
          setActiveSpeaker(null); // Clear active speaker if all mics are off
        }
      } else {
        console.warn("No volumes reported.");
        setActiveSpeaker(null); // Clear active speaker if no volumes are reported
      }
    };
    
    
    
    client.on('user-joined', handleUserJoined);
    client.on('user-published', handleUserPublished);
    client.on('user-unpublished', handleUserUnpublished);
    client.on('user-left', handleUserLeft);
    client.on('connection-state-change', handleConnectionStateChange);
    client.on('user-info-updated', handleRemoteUserConnectionStateChange);
    client.enableAudioVolumeIndicator();
    client.on('volume-indicator', handleVolumeIndicator);
    // client.on('volume-indicator', (volumes) => {
    //   if (volumes.length) {
    //     const loudestUser = volumes.reduce((prev, curr) => (curr.level > prev.level ? curr : prev));
    //     setActiveSpeaker(loudestUser.uid);
    //   }
    // });
  
    return () => {
      client.off('user-joined', handleUserJoined);
      client.off('user-published', handleUserPublished);
      client.off('user-unpublished', handleUserUnpublished);
      client.off('user-left', handleUserLeft);
      client.off('connection-state-change', handleConnectionStateChange);
      client.off('user-info-updated', handleRemoteUserConnectionStateChange);
      client.off('volume-indicator');
    };
  }, [client, localTracks, isAudioEnabled, isVideoEnabled, remoteUsers]);
  
  useEffect(() => {
    const handleResize = () => {
      if (start) {
        updateResolution();
      }
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [start, localTracks]);

  // console.log(client,"client");  
  console.log(remoteUsers,"remoteUsers");  
  console.warn('Active Speaker:', activeSpeaker);

  const startMeeting = async () => {
    if (!permissionsGranted) {
      alert('Please allow camera and microphone access to start the meeting.');
      return;
    }
  
    if (!appId || !channelName) {
      console.error('Invalid Agora configurations');
      return;
    }
  
    if (client.connectionState === "CONNECTING" || client.connectionState === "CONNECTED") {
      console.warn("Client is already in connecting/connected state. Join operation skipped.");
      return; // Prevent duplicate join attempts
    }
  
    let microphoneTrack = null;
    let cameraTrack = null;
    setLoading(true);
    const isPortrait = detectOrientation();
  
    try {
      // Create microphone track
      if (isAudioEnabled) {
        microphoneTrack = await AgoraRTC.createMicrophoneAudioTrack();
        microphoneTrack.setEnabled(true);
      } else {
        microphoneTrack = await AgoraRTC.createMicrophoneAudioTrack();
        microphoneTrack.setEnabled(false);
      }
  
      // Create camera track with the selected camera ID
      if (title !== "Audio") {
        cameraTrack = await AgoraRTC.createCameraVideoTrack({
          cameraId: selectedCamera,
          encoderConfig: {
            width: isPortrait ? 720 : 1280,
            height: isPortrait ? 1280 : 720,
            frameRate: 30,
            orientationMode: isPortrait ? 'fixedPortrait' : 'fixedLandscape',
          },
        });
  
        cameraTrack.setEnabled(isVideoEnabled);
      }
  
      setLocalTracks({ audio: microphoneTrack, video: cameraTrack });
  
      const localUserName = username || 'Local User';
      await client.join(appId, channelName, token, localUserName);
      console.log('Joined channel successfully!');
  
      // Store the local user name after a successful join
      setUserNames((prev) => ({ ...prev, [client.uid]: localUserName }));
  
      // Publish only enabled tracks
      if (microphoneTrack && microphoneTrack.enabled) {
        await client.publish([microphoneTrack]);
      }
      if (cameraTrack && cameraTrack.enabled) {
        await client.publish([cameraTrack]);
      }
  
      setStart(true);
      setLoading(false);
      setHasJoined(true);
      console.log('Meeting started with resolution:', isPortrait ? 'Portrait' : 'Landscape');
    } catch (error) {
      console.error('Error starting meeting:', error);
      setError(error?.toString());
      setLoading(false);
  
      // Stop and close Agora tracks if join fails
      if (microphoneTrack) {
        microphoneTrack.stop();
        microphoneTrack.close();
      }
      if (cameraTrack) {
        cameraTrack.stop();
        cameraTrack.close();
      }

      // Explicitly release any lingering media streams
      try {
        const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        mediaStream.getTracks().forEach((track) => track.stop());
        console.log('Camera and microphone fully released after join failure.');
      } catch (cleanupError) {
        console.error('Error releasing camera and microphone after join failure:', cleanupError);
      }

      // Reset local tracks and media state
      setLocalTracks({ audio: null, video: null });
    }
  };

  const endMeeting = async () => {
    try {
      setLoading(true);
  
      if (hasJoined) {
        // Stop and unpublish the audio track
        if (localTracks.audio) {
          await client.unpublish(localTracks.audio);
          localTracks.audio.stop();
          localTracks.audio.close();
          localTracks.audio = null; // Ensure the reference is cleared
        }
  
        // Stop and unpublish the video track
        if (localTracks.video) {
          if (localTracks.video.mediaStreamTrack) {
            localTracks.video.mediaStreamTrack.stop(); // Stop the underlying media track
          }
          await client.unpublish(localTracks.video);
          localTracks.video.stop();
          localTracks.video.close();
          localTracks.video = null; // Ensure the reference is cleared
        }
  
        // Leave the Agora channel
        await client.leave();
      }
  
      // Reset state
      setLoading(false);
      setStart(false);
      setHasJoined(false);
      setIsAudioEnabled(true);
      setIsVideoEnabled(false);
      setRemainingTime(duration * 60);
      setRemoteUsers([]);
      setUserNames({});
      setLocalTracks({ audio: null, video: null });
      stopPreview();
  
      console.log("Meeting ended and resources released.");
    } catch (error) {
      console.error("Error ending meeting:", error);
      setError(error?.toString());
      setLoading(false);
    }
  };  

  const toggleMic = async () => {
    try {
      if (!localTracks.audio) {
        // If no audio track exists, create one and publish it
        const newMicTrack = await AgoraRTC.createMicrophoneAudioTrack();
        setLocalTracks((prev) => ({ ...prev, audio: newMicTrack }));
        await client.publish(newMicTrack);
        console.log("Microphone track published.");
        setIsAudioEnabled(true);
      } else {
        // Toggle the current audio track
        const newState = !isAudioEnabled;
        await localTracks.audio.setEnabled(newState);
  
        if (newState) {
          await client.publish(localTracks.audio); // Ensure the track is published
          console.log("Audio track enabled and published.");
        } else {
          await client.unpublish(localTracks.audio); // Unpublish if disabled
          console.log("Audio track disabled and unpublished.");
        }
  
        setIsAudioEnabled(newState);
      }
    } catch (error) {
      console.error("Error toggling microphone:", error);
      setError("Failed to toggle microphone. Please try again.");
    }
  };
  
  const toggleVideo = async () => {
    try {
      if (!localTracks.video) {
        // If no video track exists, create one and publish it
        const newCameraTrack = await AgoraRTC.createCameraVideoTrack({
          cameraId: selectedCamera,
          encoderConfig: {
            width: isPortrait ? 720 : 1280,
            height: isPortrait ? 1280 : 720,
            frameRate: 30,
            orientationMode: isPortrait ? 'fixedPortrait' : 'fixedLandscape',
          },
        });
  
        setLocalTracks((prev) => ({ ...prev, video: newCameraTrack }));
        await client.publish(newCameraTrack);
        console.log("Camera track published.");
        setIsVideoEnabled(true);
      } else {
        // Toggle the current video track
        const newState = !isVideoEnabled;
        await localTracks.video.setEnabled(newState);
  
        if (newState) {
          await client.publish(localTracks.video); // Ensure the track is published
          console.log("Video track enabled and published.");
        } else {
          await client.unpublish(localTracks.video); // Unpublish if disabled
          console.log("Video track disabled and unpublished.");
        }
  
        setIsVideoEnabled(newState);
      }
    } catch (error) {
      console.error("Error toggling video:", error);
      setError("Failed to toggle camera. Please try again.");
    }
  };
  
  const flipCamera = async () => {
    try {
      if (localTracks.video) {
        const devices = await AgoraRTC.getCameras();
        console.log('Available devices:', devices);
  
        if (devices.length > 1) {
          const currentDeviceId = localTracks.video.mediaStreamTrack.getSettings().deviceId;
          console.log('Current Camera Device ID:', currentDeviceId);
  
          const currentIndex = devices.findIndex((device) => device.deviceId === currentDeviceId);
          const nextDevice = devices[(currentIndex + 1) % devices.length];
  
          if (!nextDevice || nextDevice.deviceId === currentDeviceId) {
            console.warn('No alternative camera found or already using the selected camera.');
            return;
          }
  
          console.log(`Switching to camera: ${nextDevice.label}`);
  
          // Stop and unpublish the current video track
          if (localTracks.video.mediaStreamTrack) {
            localTracks.video.mediaStreamTrack.stop();
          }
          await localTracks.video.stop();
          await client.unpublish(localTracks.video);
  
          // Create a new video track with the next camera
          const newVideoTrack = await AgoraRTC.createCameraVideoTrack({
            cameraId: nextDevice.deviceId,
          });
  
          // Update the localTracks state with the new video track
          setLocalTracks((prev) => ({ ...prev, video: newVideoTrack }));
  
          // Publish the new video track
          await client.publish(newVideoTrack);
  
          console.log(`Successfully switched to camera: ${nextDevice.label}`);
        } else {
          console.warn('No additional cameras available to switch.');
        }
      } else {
        console.warn('No active video track to switch cameras.');
      }
    } catch (error) {
      console.error('Error switching cameras:', error);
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
      
      {start && role === "User" && (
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

          {reconnectMessage && (
                <Box sx={{ textAlign: "center" }}>
                  <CircularProgress color="inherit" />
                  <Typography variant="h6" mt={2} sx={{ color: '#fff' }}>
                    {reconnectMessage}
                  </Typography>
                </Box>
          )}
          {!reconnectMessage && (
            <>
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
              {start && title !== 'Audio' ? (

                isVideoEnabled ?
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
                : 
                <div
                  style={{
                    width: '100%',
                    height: '100%',
                    backgroundColor: '#000',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff',
                  }}
                >
                  {title === 'Audio' ? (
                    <MicIcon style={{ fontSize: '50px', marginBottom: '10px', color: '#666' }} />
                  ) : (
                    <VideocamOffIcon style={{ fontSize: '50px', marginBottom: '10px', color: '#666' }} />
                  )}
                  <Typography variant="h6" style={{ color: '#666', textAlign: 'center' }}>
                    {userNames[client.uid] || 'Local User'}
                  </Typography>
                </div>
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
                          backgroundColor: '#222',
                          padding: '0 4px',
                          borderRadius: '4px',
                        }}
                      >
                        {userNames[user.uid] || `User ${user.uid}`}
                      </div>
                    </>
                  ) : (
                    <>
                      <div
                      style={{
                        width: '100%',
                        height: '100%',
                        backgroundColor: '#000',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#fff',
                      }}
                      >
                      {title === 'Audio' ? 
                      <MicIcon style={{ fontSize: '50px', marginBottom: '10px', color : "#666" }} />
                      :
                      <VideocamOffIcon style={{ fontSize: '50px', marginBottom: '10px', color : "#666" }} />
                      }
                      <Typography variant="h6" style={{ color : "#666" }}>{userNames[user.uid] || `User ${user.uid}`}</Typography>
                      </div>
                    </>
                  )}
                </div>
              ))
            }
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
                        disabled={!isVideoEnabled}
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
            </>
          )} 
          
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