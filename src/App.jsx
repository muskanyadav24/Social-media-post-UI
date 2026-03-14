import Post from './components/Post'
import profile from "./assets/images/face.jpg";
import profile1 from "./assets/images/face1.jpg";
import profile2 from "./assets/images/face2.jpg";
import profile3 from "./assets/images/face3.jpg";
import profile4 from "./assets/images/face4.jpg";

function App() {

  const posts = [
    {
      id: 1,
      username: "miku_24_",
      profile: profile,
      image: "https://i.pinimg.com/736x/e4/fc/0d/e4fc0d63379803a6c9fc0c5d402b88a2.jpg"
    },
    {
      id: 2,
      username: "kru_11_",
      profile: profile1,
      image: "https://b.zmtcdn.com/data/pictures/4/21769704/a3de08b852cbd43e13607a3f53f7d7e3.jpg"
    },
    {
      id: 3,
      username: "sara_24",
      profile: profile2,
      image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1c/42/21/f6/chocolatyyy.jpg?w=900&h=500&s=1"
    },
    {
      id: 4,
      username: "john_doe",
      profile: profile3,
      image: "https://i.pinimg.com/474x/3d/77/07/3d77073c65dc1044dd88bd95402fb9e8.jpg"
    },
    {
      id: 5,
      username: "jim_24_",
      profile: profile4,
      image: "https://img.freepik.com/free-photo/studio-close-up-portrait-young-fresh-blonde-woman-brown-straw-poncho-wool-black-trendy-hat-round-glasses-looking-camera-green-leather-had-bag_273443-1121.jpg"
    }
  ];

  return (
    <div>
      <h2 style={{ margin: "0", color: "#E3DBBB", fontSize: "32px", fontWeight: "700", textAlign: "center", textTransform: "uppercase", padding: "20px", background: "#1e1e1e", boxShadow: "0 4px 8px rgba(0,0,0,0.4)" }}>
        Social Media Post
      </h2>

      {posts.map((post) => (
        <Post
          key={post.id}
          username={post.username}
          profile={post.profile}
          image={post.image}
        />
      ))}
    </div>
  );
}

export default App
