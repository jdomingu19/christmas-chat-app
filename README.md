# Christmas Chat App 🎄

A festive **full-stack real-time chat application** built with the MERN stack and Socket.io. Sign in, spot who's online and send messages instantly, all wrapped in a warm, seasonal interface.

<!-- Replace with your screenshot -->
<img width="1293" height="648" alt="image" src="https://github.com/user-attachments/assets/f0593289-3a06-4c7a-9605-8488987cc9a4" />
<img width="1297" height="646" alt="image" src="https://github.com/user-attachments/assets/a49fa279-344d-4e6b-992a-c28b2847f55f" />
<img width="1298" height="646" alt="image" src="https://github.com/user-attachments/assets/5b822d00-0c80-42ed-a377-bb72fb4cbcc3" />
<img width="1291" height="649" alt="image" src="https://github.com/user-attachments/assets/89955d21-9e67-4288-a4f2-dc56f281bbc7" />

## Tech Stack ⚙️

![Static Badge](https://img.shields.io/badge/react-18+-1C2024?style=for-the-badge&logo=react&logoColor=white&labelColor=101010)
![Static Badge](https://img.shields.io/badge/react_router-6+-1C2024?style=for-the-badge&logo=reactrouter&logoColor=white&labelColor=101010)
![Static Badge](https://img.shields.io/badge/tailwind_css-3+-1C2024?style=for-the-badge&logo=tailwindcss&logoColor=white&labelColor=101010)
![Static Badge](https://img.shields.io/badge/daisyui-4+-1C2024?style=for-the-badge&logo=daisyui&logoColor=white&labelColor=101010)
![Static Badge](https://img.shields.io/badge/zustand-4+-1C2024?style=for-the-badge&labelColor=101010)
![Static Badge](https://img.shields.io/badge/vite-5+-1C2024?style=for-the-badge&logo=vite&logoColor=white&labelColor=101010)
![Static Badge](https://img.shields.io/badge/node.js-20+-1C2024?style=for-the-badge&logo=node.js&logoColor=white&labelColor=101010)
![Static Badge](https://img.shields.io/badge/express.js-4+-1C2024?style=for-the-badge&logo=express&logoColor=white&labelColor=101010)
![Static Badge](https://img.shields.io/badge/mongodb-1C2024?style=for-the-badge&logo=mongodb&logoColor=white&labelColor=101010)
![Static Badge](https://img.shields.io/badge/socket.io-4+-1C2024?style=for-the-badge&logo=socketdotio&logoColor=white&labelColor=101010)
![Static Badge](https://img.shields.io/badge/jwt-auth-1C2024?style=for-the-badge&logo=jsonwebtokens&logoColor=white&labelColor=101010)
![Static Badge](https://img.shields.io/badge/cloudinary-1C2024?style=for-the-badge&logo=cloudinary&logoColor=white&labelColor=101010)

## Features ✨

- 🔐 **Secure authentication** with JWT.
- ⚡ **Instant messaging** powered by Socket.io.
- 🟢 **Live online status** for every user.
- 🖼️ **Image sharing** and profile pictures via Cloudinary.
- 🎁 **Festive themes** with Tailwind CSS and DaisyUI.
- 🧠 **Global state management** with Zustand.
- 🛡️ **Error handling** on both client and server.

## Getting Started 🚀

Clone the repository:

```bash
git clone https://github.com/jdomingu19/christmas-chat-app.git
cd christmas-chat-app
```

Install dependencies:

```bash
npm install
npm install --prefix frontend
```

Create a `.env` file in the project root:

```env
PORT=5001
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

NODE_ENV=development
```

Start the development server:

```bash
npm run dev
```

## Production Build 📦

```bash
npm run build
npm start
```

Express serves the React app directly, so everything runs from a single URL.

## License ⚖️

Distributed under the MIT License.

> Built with ♥ by Jesús Domínguez [@jdomingu19](https://github.com/jdomingu19/)
