// Assets are now served from public folder for production compatibility
const assetPath = "/assets/";

const assets = {
  avatar_icon: `${assetPath}avatar_icon.png`,
  gallery_icon: `${assetPath}gallery_icon.svg`,
  help_icon: `${assetPath}help_icon.png`,
  logo_big: `${assetPath}logo_big.svg`,
  logo_icon: `${assetPath}logo_icon.svg`,
  logo: `${assetPath}logo.png`,
  search_icon: `${assetPath}search_icon.png`,
  send_button: `${assetPath}send_button.svg`,
  menu_icon: `${assetPath}menu_icon.png`,
  arrow_icon: `${assetPath}arrow_icon.png`,
  code: `${assetPath}code.svg`,
  bgImage: `${assetPath}bgImage.svg`,
  profile_martin: `${assetPath}profile_martin.png`,
  profile_alison: `${assetPath}profile_alison.png`,
  profile_richard: `${assetPath}profile_richard.png`,
  profile_enrique: `${assetPath}profile_enrique.png`,
  profile_marco: `${assetPath}profile_marco.png`,
};

export default assets;

export const imagesDummyData = [
  `${assetPath}pic1.png`,
  `${assetPath}pic2.png`,
  `${assetPath}pic3.png`,
  `${assetPath}pic4.png`,
  `${assetPath}pic1.png`,
  `${assetPath}pic2.png`,
];

export const userDummyData = [
  {
    _id: "680f50aaf10f3cd28382ecf2",
    email: "test1@greatstack.dev",
    fullName: "Alison Martin",
    profilePic: `${assetPath}profile_alison.png`,
    bio: "Hi Everyone, I am Using QuickChat",
  },
  {
    _id: "680f50e4f10f3cd28382ecf9",
    email: "test2@greatstack.dev",
    fullName: "Martin Johnson",
    profilePic: `${assetPath}profile_martin.png`,
    bio: "Hi Everyone, I am Using QuickChat",
  },
  {
    _id: "680f510af10f3cd28382ed01",
    email: "test3@greatstack.dev",
    fullName: "Enrique Martinez",
    profilePic: `${assetPath}profile_enrique.png`,
    bio: "Hi Everyone, I am Using QuickChat",
  },
  {
    _id: "680f5137f10f3cd28382ed10",
    email: "test4@greatstack.dev",
    fullName: "Marco Jones",
    profilePic: `${assetPath}profile_marco.png`,
    bio: "Hi Everyone, I am Using QuickChat",
  },
  {
    _id: "680f516cf10f3cd28382ed11",
    email: "test5@greatstack.dev",
    fullName: "Richard Smith",
    profilePic: `${assetPath}profile_richard.png`,
    bio: "Hi Everyone, I am Using QuickChat",
  },
];

export const messagesDummyData = [
  {
    _id: "680f571ff10f3cd28382f094",
    senderId: "680f5116f10f3cd28382ed02",
    receiverId: "680f50e4f10f3cd28382ecf9",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    seen: true,
    createdAt: "2025-04-28T10:23:27.844Z",
  },
  {
    _id: "680f5726f10f3cd28382f0b1",
    senderId: "680f50e4f10f3cd28382ecf9",
    receiverId: "680f5116f10f3cd28382ed02",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    seen: true,
    createdAt: "2025-04-28T10:23:34.520Z",
  },
  {
    _id: "680f5729f10f3cd28382f0b6",
    senderId: "680f5116f10f3cd28382ed02",
    receiverId: "680f50e4f10f3cd28382ecf9",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    seen: true,
    createdAt: "2025-04-28T10:23:37.301Z",
  },
  {
    _id: "680f572cf10f3cd28382f0bb",
    senderId: "680f50e4f10f3cd28382ecf9",
    receiverId: "680f5116f10f3cd28382ed02",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    seen: true,
    createdAt: "2025-04-28T10:23:40.334Z",
  },
  {
    _id: "680f573cf10f3cd28382f0c0",
    senderId: "680f50e4f10f3cd28382ecf9",
    receiverId: "680f5116f10f3cd28382ed02",
    image: `${assetPath}img1.jpg`,
    seen: true,
    createdAt: "2025-04-28T10:23:56.265Z",
  },
  {
    _id: "680f5745f10f3cd28382f0c5",
    senderId: "680f5116f10f3cd28382ed02",
    receiverId: "680f50e4f10f3cd28382ecf9",
    image: `${assetPath}img2.jpg`,
    seen: true,
    createdAt: "2025-04-28T10:24:05.164Z",
  },
  {
    _id: "680f5748f10f3cd28382f0ca",
    senderId: "680f5116f10f3cd28382ed02",
    receiverId: "680f50e4f10f3cd28382ecf9",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    seen: true,
    createdAt: "2025-04-28T10:24:08.523Z",
  },
];
