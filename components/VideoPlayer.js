
import { Player } from 'video-react';
import 'video-react/dist/video-react.css';

export default function VideoPlayer({ src }) {
  return (
    <div style={{ maxWidth: "800px", margin: "20px auto" }}>
      <Player src={src} />
    </div>
  );
}
