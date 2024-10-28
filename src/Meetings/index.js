// import React, { useState, useEffect, useRef } from 'react';
// import AgoraRTC from 'agora-rtc-sdk-ng';
// import { AgoraRTCProvider } from 'agora-rtc-react';
// import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
// import { useSelector } from 'react-redux';
// import { agoraConfig } from './AgoraConfig';

// // Agora configurations
// const appId = agoraConfig?.appId;
// const token = agoraConfig?.token;
// const channelName = agoraConfig?.channelName;

// const Meetings = () => {
//   const client = AgoraRTC.createClient({ mode: 'rtc', codec: 'vp8' });

//   return (
//     <AgoraRTCProvider client={client}>
//       <MeetingComponent client={client} />
//     </AgoraRTCProvider>
//   );
// };

// const MeetingComponent = ({ client }) => {
//   const [start, setStart] = useState(false);
//   const [permissionsGranted, setPermissionsGranted] = useState(null);
//   const [localTracks, setLocalTracks] = useState({ audio: null, video: null });
//   const [isAudioEnabled, setIsAudioEnabled] = useState(true);
//   const [isVideoEnabled, setIsVideoEnabled] = useState(true);
//   const [remoteUsers, setRemoteUsers] = useState([]);
//   const [error, setError] = useState(null);
//   const localVideoRef = useRef(null);

//   const { userData } = useSelector((state) => state.AuthSlice);
//   const isHost = userData?.role_id === 32; // Assume user role is stored in userData

//   console.log(userData, "userData");

//   const checkPermissions = async () => {
//     try {
//       const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: true });
//       stream.getTracks().forEach((track) => track.stop());
//       setPermissionsGranted(true);
//     } catch (error) {
//       console.error('Permissions denied:', error);
//       setPermissionsGranted(false);
//     }
//   };

//   useEffect(() => {
//     checkPermissions(); // Check permissions on component mount
//   }, []);

//   // Handle Join Meeting as Host or Audience
//   const handleJoin = async () => {
//     if (!permissionsGranted) {
//       setError('Please allow access to the camera and microphone.');
//       return;
//     }

//     try {
//       const [microphoneTrack, cameraTrack] = await AgoraRTC.createMicrophoneAndCameraTracks();
//       setLocalTracks({ audio: microphoneTrack, video: cameraTrack });

//       // Join the channel with user ID and name
//       await client.join(appId, channelName, token, userData?.name);

//       setStart(true);
//       setError(null);

//       // Wait for video container to render
//       setTimeout(() => {
//         if (localVideoRef.current && cameraTrack) {
//           cameraTrack.play(localVideoRef.current);
//           microphoneTrack.setEnabled(true);
//         }
//       }, 300);

//       // Publish local tracks if the user is the host
//       if (isHost) {
//         await client.publish([microphoneTrack, cameraTrack]);
//       }

//       // Listen for remote users
//       client.on('user-published', handleUserPublished);
//       client.on('user-unpublished', handleUserUnpublished);
//     } catch (err) {
//       console.error('Error joining the channel:', err);
//       setError(err?.toString());
//     }
//   };

//   // Handle User Published
// const handleUserPublished = async (user, mediaType) => {
//   try {
//     await client.subscribe(user, mediaType);

//     // Play the remote video/audio track
//     if (mediaType === 'video' && user.videoTrack) {
//       const remoteVideoContainer = document.getElementById(`remote-video-${user.uid}`);

//       // Check if the container exists before playing the video
//       // if (remoteVideoContainer) {
//       //   user.videoTrack.play(remoteVideoContainer);
//       // }
//       setTimeout(() => {
//         if (user.videoTrack && remoteVideoContainer) {
//           user.videoTrack.play(remoteVideoContainer);
//         }
//       }, 300);
//     }

//     if (mediaType === 'audio' && user.audioTrack) {
//       user.audioTrack.play();
//     }

//     // Add the remote user to the state
//     setRemoteUsers((prevUsers) => {
//       const isUserAlreadyAdded = prevUsers.some((u) => u.uid === user.uid);
//       if (!isUserAlreadyAdded) {
//         return [...prevUsers, { uid: user.uid, name: user.uid }];
//       }
//       return prevUsers;
//     });
//   } catch (error) {
//     console.error('Error subscribing to user:', error);
//   }
// };
//   // Handle User Unpublished
//   const handleUserUnpublished = (user) => {
//     setRemoteUsers((prevUsers) => prevUsers.filter((u) => u.uid !== user.uid));
//   };

//   // Stop audio and video tracks
//   const stopAudioVideo = () => {
//     if (localTracks.audio) {
//       localTracks.audio.stop();
//       localTracks.audio.close(); // Stop and release the audio
//     }
//     if (localTracks.video) {
//       localTracks.video.stop();
//       localTracks.video.close(); // Stop and release the video
//     }
//   };

//   // Handle Leave Meeting
//   const handleLeave = async () => {
//     try {
//       stopAudioVideo(); // Stop and close local tracks

//       await client.leave(); // Leave the Agora channel

//       setStart(false);
//       setRemoteUsers([]);
//     } catch (error) {
//       console.error('Error leaving the meeting:', error);
//     }
//   };

//   // Toggle Audio
//   const toggleAudio = () => {
//     if (localTracks.audio) {
//       localTracks.audio.setEnabled(!isAudioEnabled);
//       setIsAudioEnabled(!isAudioEnabled);
//     }
//   };

//   // Toggle Video
//   const toggleVideo = () => {
//     if (localTracks.video) {
//       if (isVideoEnabled) {
//         localTracks.video.setEnabled(false);
//         localTracks.video.stop();
//       } else {
//         localTracks.video.setEnabled(true);
//         localTracks.video.play(localVideoRef.current);
//       }
//       setIsVideoEnabled(!isVideoEnabled);
//     }
//   };

//   return (
//     <div>
//       <h1>Meeting</h1>

//       {error && (
//         <div style={{ color: 'red', marginBottom: '10px' }}>
//           {error}
//         </div>
//       )}

//       {permissionsGranted === false && (
//         <div style={{ color: 'red', marginBottom: '10px' }}>
//           Please allow access to the camera and microphone to join the meeting.
//         </div>
//       )}

//       {!start && permissionsGranted && (
//         <MuiSubmitBtn
//           text={isHost ? 'Start Meeting' : 'Join Meeting'}
//           type="button"
//           onClick={handleJoin}
//         />
//       )}

//       {start && (
//         <>
//           <div
//             className="video-frame"
//             style={{
//               display: 'flex',
//               gap: '3px',
//               height: '500px',
//               width: '800px',
//               overflow: 'hidden',
//             }}
//           >
//             {/* Local video container */}
//             <div
//               className="video-container"
//               ref={localVideoRef}
//               style={{
//                 flex: '1',
//                 width: remoteUsers.length > 0 ? '50%' : '100%',
//                 height: '100%',
//                 position: 'relative',
//               }}
//             >
//               <div className="label" style={labelStyle}>
//                 {userData?.name}
//               </div>
//             </div>

//             {/* Remote video containers */}
//             {remoteUsers.map((user) => (
//               <div
//                 key={user.uid}
//                 id={`remote-video-${user.uid}`}
//                 className="video-container"
//                 style={{
//                   flex: '1',
//                   width: '50%',
//                   height: '100%',
//                   position: 'relative',
//                 }}
//               >
//                 <div className="label" style={labelStyle}>
//                   {user.name}
//                 </div>
//               </div>
//             ))}
//           </div>

//           <div style={{ display: 'flex', gap: '3px', marginTop: '20px' }}>
//             <MuiSubmitBtn
//               text={isAudioEnabled ? 'Mute Audio' : 'Unmute Audio'}
//               type="button"
//               onClick={toggleAudio}
//             />
//             <MuiSubmitBtn
//               text={isVideoEnabled ? 'Disable Video' : 'Enable Video'}
//               type="button"
//               onClick={toggleVideo}
//             />
//             <MuiSubmitBtn
//               text={'Leave Meeting'}
//               type="button"
//               onClick={handleLeave}
//             />
//           </div>
//         </>
//       )}
//     </div>
//   );
// };

// const labelStyle = {
//   position: 'absolute',
//   top: '10px',
//   left: '10px',
//   padding: '5px 10px',
//   backgroundColor: 'rgba(0, 0, 0, 0.6)',
//   color: '#fff',
//   borderRadius: '5px',
//   fontSize: '14px',
//   zIndex: 10,
// };

// export default Meetings;
