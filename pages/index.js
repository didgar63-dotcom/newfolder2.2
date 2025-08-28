
import Header from "../components/Header";
import VideoPlayer from "../components/VideoPlayer";

export default function Home() {
  return (
    <div>
      <Header />
      <main>
        <h1>DidgarAcademy Demo</h1>
        <VideoPlayer src="/demo-video.mp4" />
      </main>
    </div>
  );
}
