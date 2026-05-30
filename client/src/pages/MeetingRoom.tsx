import { useParams, useNavigate } from "react";
import { JitsiMeeting } from "@jitsi/react-sdk";
import { useAuth } from "../context/AuthContext";

const MeetingRoom = () => {
  const { roomName } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  if (!roomName) {
    return <div className="p-8 text-center">Room not found</div>;
  }

  const handleReadyToClose = () => {
    // When the user clicks the hangup button, redirect back
    navigate("/live-classes");
  };

  return (
    <div className="w-full h-screen bg-slate-900">
      <JitsiMeeting
        domain="meet.jit.si"
        roomName={roomName}
        configOverwrite={{
          startWithAudioMuted: true,
          startWithVideoMuted: false,
        }}
        interfaceConfigOverwrite={{
          DISABLE_JOIN_LEAVE_NOTIFICATIONS: true,
        }}
        userInfo={{
          displayName: user ? user.name : "Guest Student",
        }}
        onApiReady={(externalApi) => {
          // Listeners if needed
        }}
        getIFrameRef={(iframeRef) => {
          iframeRef.style.height = "100%";
          iframeRef.style.width = "100%";
        }}
        onReadyToClose={handleReadyToClose}
      />
    </div>
  );
};

export default MeetingRoom;
