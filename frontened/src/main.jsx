import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import ProtectedRoute from './components/protecedRoute.jsx'
import App from './App.jsx'
import store from './store/reduxstore.jsx'
import {Provider} from "react-redux"
import { BrowserRouter, createBrowserRouter } from "react-router-dom";

import './index.css'



// const router = createBrowserRouter([
//   {
//     path:'/',
//     element:<App/>,
//     children:[
//       {
//         path:'/',
//         element:<Home/>
//       },
//       {
//         path:'/login',
//         element:<Login/>
//       },
//       {
//         path:'/register',
//         element:<Register/>
//       },

//       {
//         path:'/video/:videoId',
//         element:(
//           <ProtectedRoute>
//             <VideoPage/>
//           </ProtectedRoute>
//         )
//       },

//       {
//         path:'/video/upload',
//         element:(
//           <ProtectedRoute>
//             <UploadVideo/>
//           </ProtectedRoute>
//         )
//       },
//       {
//         path:'/video/update/:videoId',
//         element:(
//           <ProtectedRoute>
//             <UploadVideo/>
//           </ProtectedRoute>
//         )
//       },
//       {
//         path:'/update/account-details',
//         element:(
//           <ProtectedRoute>
//             <UpdateAccount/>
//           </ProtectedRoute>
//         )
//       },
//       {
//         path:'/update/avatar',
//         element:(
//           <ProtectedRoute>
//             <UpdateAvatar/>
//           </ProtectedRoute>
//         )
//       },
//       {
//         path:'/update/coverimage',
//         element:(
//           <ProtectedRoute>
//             <UpdateCoverImage/>
//           </ProtectedRoute>
//         )
//       },
//       {
//         path:'/profile/channel-profile',
//         element:(
//           <ProtectedRoute>
//             <ChannelProfile/>
//           </ProtectedRoute>
//         )
//       },
//       {
//         path:'/get-all-liked-video',
//         element:(
//           <ProtectedRoute>
//             <AllLikedVideos/>
//           </ProtectedRoute>
//         )
//       },
//       {
//         path:'/history/video-history',
//         element:(
//           <ProtectedRoute>
//             <UserHistory/>
//           </ProtectedRoute>
//         )
//       },
//     ]
//   }
// ])




createRoot(document.getElementById('root')).render(

    // <StrictMode>
      <Provider store={store}>
        <BrowserRouter>
     <App />
     </BrowserRouter>
    </Provider>
  // {/* </StrictMode>, */}
  
)
