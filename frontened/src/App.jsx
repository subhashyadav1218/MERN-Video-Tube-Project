import { Routes, Route} from "react-router-dom";
import Register from "./Pages/registration";
import Home from "./Pages/home";
import Login from "./Pages/login";
import VideoPage from "./Pages/videoPage";
import ChannelProfile from "./Pages/getChannelProfile";
import UpdateProfile from "./Pages/updateAccount";
import UserHistory from "./Pages/getUserHistory";
import ChangePassword from "./Pages/changeCurrentPassword";
import UploadVideo from "./Pages/uploadVideo";
import UpdateVideo from "./Pages/updateVideo";
import './App.css';



function App() {

  return (
    <Routes>
      <Route path="/" element={ <Home /> }/>
      <Route path="/video/:videoId" element={<VideoPage />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/upload" element={<UploadVideo />} />
      <Route path="/channel/:username" element={<ChannelProfile/>} />
      <Route path="/update-account-details" element={<UpdateProfile/>} />
      <Route path="/history" element={<UserHistory/>} />
      <Route path="/change-password" element={<ChangePassword/>} />
      <Route path="/update-video/:videoId" element={<UpdateVideo/>}/>
    </Routes>

  );
}

export default App;
