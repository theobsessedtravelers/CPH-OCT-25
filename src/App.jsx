import Reel from './components/Reel';
import './App.css';

const sampleReel = {
  id: 1,
  videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
  user: {
    username: 'theobsessedtravelers',
    avatar: 'https://i.pravatar.cc/150?img=12',
  },
  caption:
    'Exploring hidden gems around the world! This place was absolutely breathtaking. Have you ever been somewhere that just took your breath away? Let us know in the comments below!',
  music: 'Original Audio - theobsessedtravelers',
  likes: 24500,
  comments: 1832,
  shares: 456,
};

function App() {
  return (
    <div className="app">
      <Reel reel={sampleReel} />
    </div>
  );
}

export default App;
