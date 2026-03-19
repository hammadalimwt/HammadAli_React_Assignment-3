import React from "react";
import CardList from "./Components/CardList";
import "./index.css";
function App() {
  const cardData = [
    {
      image:
        "https://cdn.pixabay.com/photo/2016/03/27/18/54/technology-1283624_960_720.jpg",
      title: "Web Development",
      description: "Learn HTML, CSS, and JavaScript to build modern websites.",
      buttonText: "Read More",
    },
    {
      image:
        "https://cdn.pixabay.com/photo/2015/05/28/14/36/ux-787968_960_720.jpg",
      title: "Mobile Development",
      description: "Build iOS and Android apps with React Native or Flutter.",
      buttonText: "Read More",
    },
    {
      image:
        "https://media.istockphoto.com/id/1487389484/photo/creative-front-end-developer-brainstorming-ui-design-scrutinize.jpg?s=2048x2048&w=is&k=20&c=2vzcqr3QVdgsPN0NZePUgpLj0mdyqgLlu_93FfHwsXY=",
      title: "UI/UX Design",
      description: "Master design principles and tools like Figma and Sketch.",
      buttonText: "Read More",
    },
    {
      image:
        "https://cdn.pixabay.com/photo/2016/03/27/18/54/technology-1283624_960_720.jpg",
      title: "Web Development",
      description: "Learn HTML, CSS, and JavaScript to build modern websites.",
      buttonText: "Read More",
    },
    {
      image:
        "https://cdn.pixabay.com/photo/2015/05/28/14/36/ux-787968_960_720.jpg",
      title: "Mobile Development",
      description: "Build iOS and Android apps with React Native or Flutter.",
      buttonText: "Read More",
    },
    {
      image:
        "https://media.istockphoto.com/id/1487389484/photo/creative-front-end-developer-brainstorming-ui-design-scrutinize.jpg?s=2048x2048&w=is&k=20&c=2vzcqr3QVdgsPN0NZePUgpLj0mdyqgLlu_93FfHwsXY=",
      title: "UI/UX Design",
      description: "Master design principles and tools like Figma and Sketch.",
      buttonText: "Read More",
    },
  ];

  return (
    <div className="app">
      <h1>Learning Paths</h1>
      <CardList cards={cardData} />
    </div>
  );
}

export default App;
