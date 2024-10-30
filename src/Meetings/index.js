
import React, { useState, useEffect, useRef } from 'react';
import { useSelector } from 'react-redux';
import AgoraRTC from 'agora-rtc-sdk-ng';
import { AgoraRTCProvider } from 'agora-rtc-react';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { agoraConfig } from './AgoraConfig';
import MicIcon from '@mui/icons-material/Mic';
import MicOffIcon from '@mui/icons-material/MicOff';
import VideocamIcon from '@mui/icons-material/Videocam';
import VideocamOffIcon from '@mui/icons-material/VideocamOff';

// Agora configurations
const appId = agoraConfig?.appId;
const token = agoraConfig?.token;
const channelName = agoraConfig?.channelName;

// Main Meeting Component
const Meetings = () => {
  // Initialize the RTC client
  const client = AgoraRTC.createClient({ mode: 'rtc', codec: 'vp8' });

  return (
    <AgoraRTCProvider client={client}>
      <MeetingComponent client={client} />
    </AgoraRTCProvider>
  );
};

const MeetingComponent = ({ client }) => {
  const { userData } = useSelector((state) => state.AuthSlice);
  const [start, setStart] = useState(false);
  const [localTracks, setLocalTracks] = useState({ audio: null, video: null });
  const [remoteUsers, setRemoteUsers] = useState([]); 
  const [permissionsGranted, setPermissionsGranted] = useState(false);
  const [isAudioEnabled, setIsAudioEnabled] = useState(true);
  const [isVideoEnabled, setIsVideoEnabled] = useState(true);
  const [userNames, setUserNames] = useState({});
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);


  const checkPermissions = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: true });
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
  }, []);  

  useEffect(() => {
    // Handle remote users joining
    const handleUserPublished = async (user, mediaType) => {
      await client.subscribe(user, mediaType);
      console.log(`Remote user published: ${user.uid}`);

      if (mediaType === 'video') {
        setRemoteUsers((prevUsers) => [...prevUsers, user]);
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

    // Register event handlers
    client.on('user-published', handleUserPublished);
    client.on('user-unpublished', handleUserUnpublished);

    return () => {
      // Unregister event handlers on cleanup
      client.off('user-published', handleUserPublished);
      client.off('user-unpublished', handleUserUnpublished);
    };
  }, [client]);
  
  const startMeeting = async () => {
    if (!permissionsGranted) {
      alert('Please allow camera and microphone access to start the meeting.');
      return;
    }
  
    if (!appId || !token || !channelName) {
      console.error('Invalid Agora configurations');
      return;
    }
    setLoading(true);
  
    let mediaStream = null;
    let microphoneTrack = null;
    let cameraTrack = null;
  
    try {
      // Request camera and microphone access
      mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true, video: true });
      mediaStream.getTracks().forEach((track) => track.stop());
  
      // Create Agora microphone and camera tracks
      [microphoneTrack, cameraTrack] = await AgoraRTC.createMicrophoneAndCameraTracks();
      setLocalTracks({ audio: microphoneTrack, video: cameraTrack });
  
      // Attempt to join the channel
      const localUserName = userData?.name || 'Local User';
      try {
        await client.join(appId, channelName, token, localUserName);
        console.log('Joined channel successfully!');
  
        // Store the local user name after a successful join
        setUserNames((prev) => ({ ...prev, [client.uid]: localUserName }));
  
        // Publish local tracks after successful join
        await client.publish([microphoneTrack, cameraTrack]);
        setLoading(false);
        setStart(true);
        console.log('Meeting started!');
      } catch (joinError) {
        // Handle specific join errors
        console.error('Failed to join the channel:', joinError);
        setError("Failed to join the channel. Please check your token or network connection.");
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
  
        // Force stop any lingering media stream tracks
        setTimeout(async () => {
          try {
            const stopStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
            stopStream.getTracks().forEach((track) => {
              track.stop();
              console.log(`Force-stop during join failure: ${track.kind}`);
            });
            console.log('Camera and mic fully released after join failure');
          } catch (err) {
            console.error('Error during aggressive cleanup after join failure:', err);
          }
        }, 500);
  
        // Reset local tracks and media stream
        setLocalTracks({ audio: null, video: null });
        mediaStream = null;
  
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
      // Unpublish and stop local tracks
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

      // Leave the channel
      await client.leave();
      setLoading(false);
      setStart(false);
      setIsAudioEnabled(true);
      setIsVideoEnabled(true);
      setRemoteUsers([]); // Clear remote users
      setUserNames({}); // Clear user names
      console.log('Meeting ended');
    } catch (error) {
      console.error('Error ending meeting:', error);
      setError(error?.toString());
      setLoading(false);
    }
  };

  // Toggle microphone
  const toggleMic = async () => {
    if (localTracks.audio) {
      const newState = !isAudioEnabled;
      await localTracks.audio.setEnabled(newState); // Toggle audio track
      console.log(`Microphone ${newState ? 'unmuted' : 'muted'}`);
      setIsAudioEnabled(newState);
    }
  };

  // Toggle video
  const toggleVideo = async () => {
    if (localTracks.video) {
      const newState = !isVideoEnabled;
      await localTracks.video.setEnabled(newState); // Toggle video track
      console.log(`Video ${newState ? 'enabled' : 'disabled'}`);
      setIsVideoEnabled(newState);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'left', width: '100%' }}>
      <h1>Meeting</h1>

      {error && (
        <div style={{ color: 'red', marginBottom: '10px' }}>
          {error}
        </div>
      )}

      {/* Video Container */}
      <div style={{ display: 'flex', justifyContent: 'left', gap: '10px', width: '100%' }}>
        {/* Local User Video */}
        {start && localTracks.video && (
          <div style={{ position: 'relative', width: '45%', height: '400px', backgroundColor: '#000' }}>
            <VideoPlayer track={localTracks.video} />
            <div style={{ position: 'absolute', bottom: '10px', left: '10px', color: '#fff' }}>
              {userNames[client.uid] || 'Local User'}
            </div>
          </div>
        )}

        {/* Remote Users Video */}
        {start && remoteUsers.map((user) => (
          user.videoTrack && (
            <div key={user.uid} style={{ position: 'relative', width: '45%', height: '400px', backgroundColor: '#000' }}>
              <VideoPlayer track={user.videoTrack} />
              <div style={{ position: 'absolute', bottom: '10px', left: '10px', color: '#fff' }}>
                {userNames[user.uid] || `User ${user.uid}`}
              </div>
            </div>
          )
        ))}
      </div>

      {/* Control Buttons with Icons */}
      <div style={{ marginTop: '20px', display: 'flex', gap: '10px' }}>
        {start && (
          <>
            <MuiSubmitBtn
              text={
                isAudioEnabled ? (
                  <>
                    <MicIcon style={{ marginRight: '5px' }} /> Mute Audio
                  </>
                ) : (
                  <>
                    <MicOffIcon style={{ marginRight: '5px' }} /> Unmute Audio
                  </>
                )
              }
              type="button"
              onClick={toggleMic}
            />
            <MuiSubmitBtn
              text={
                isVideoEnabled ? (
                  <>
                    <VideocamIcon style={{ marginRight: '5px' }} /> Disable Video
                  </>
                ) : (
                  <>
                    <VideocamOffIcon style={{ marginRight: '5px' }} /> Enable Video
                  </>
                )
              }
              type="button"
              onClick={toggleVideo}
            />
            <MuiSubmitBtn
              text="Leave Meeting"
              type="button"
              onClick={endMeeting}
              disabled={loading}
            />
          </>
        )}

        {/* Start Meeting Button */}
        {!start && permissionsGranted && (
          <MuiSubmitBtn
            text="Join Meeting"
            type="button"
            onClick={startMeeting}
            disabled={loading}
          />
        )}

        {/* Disabled state if permissions are not granted */}
        {!start && !permissionsGranted && (
          <MuiSubmitBtn
            text="Join Meeting"
            type="button"
            onClick={() => alert('Please allow camera and mic access.')}
            disabled
          />
        )}
      </div>
    </div>
  );
};

// VideoPlayer Component to display video tracks
const VideoPlayer = ({ track }) => {
  const ref = useRef();

  useEffect(() => {
    if (track && ref.current) {
      // Delay to ensure the element is mounted
      setTimeout(() => {
        track.play(ref.current);
        console.log('Playing video track in VideoPlayer');
      }, 300); // Delay by 300ms to ensure readiness
    }

    return () => {
      if (track) {
        track.stop();
      }
    };
  }, [track]);

  return <div ref={ref} style={{ width: '100%', height: '100%' }}></div>;
};

export default Meetings;
