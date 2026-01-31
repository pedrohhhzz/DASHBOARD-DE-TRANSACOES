import React, { useRef, useState, useEffect } from "react";
import Nouislider from "nouislider-react";
import "nouislider/dist/nouislider.css";

let ffmpeg;

function App() {
  const [endTime, setEndTime] = useState(0);
  const [startTime, setStartTime] = useState(0);
  const [videoSrc, setVideoSrc] = useState("");
  const [videoFileValue, setVideoFileValue] = useState(null);
  const [isScriptLoaded, setIsScriptLoaded] = useState(false);
  const [videoTrimmedUrl, setVideoTrimmedUrl] = useState("");
  const [sections, setSections] = useState([]);

  const videoRef = useRef();

  // Carrega o script do ffmpeg
  const loadScript = (src) => {
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = src;
      script.async = true;
      script.defer = true;
      script.onload = () => resolve(script);
      script.onerror = () => reject(new Error("Script failed to load"));
      document.head.appendChild(script);
    });
  };

  useEffect(() => {
    loadScript(
      "https://cdn.jsdelivr.net/npm/@ffmpeg/ffmpeg@0.11.2/dist/ffmpeg.min.js"
    ).then(() => {
      if (typeof window !== "undefined") {
        ffmpeg = window.FFmpeg.createFFmpeg({ log: true });
        ffmpeg.load();
        setIsScriptLoaded(true);
      }
    });
  }, []);

  // Manipula o upload do arquivo
 


  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const blobURL = URL.createObjectURL(file);
      setVideoFileValue(file);
      setVideoSrc(blobURL);
    }
  };
  
const handlePauseVideo = () =>{

}

const onUpdateOnSliderChange = () => {
  //23:36
}


  return (
    <div className="App p-6 bg-gray-100 min-h-screen flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">
        Video Trimmer Editor
      </h1>

      <input
        onChange={handleFileUpload}
        type="file"
        accept="video/*"
        className="mb-4 p-2 border border-gray-300 rounded-md shadow-sm"
      />

      {videoSrc &&(
        <>
        <video 
        src={videoSrc}
        ref={videoSrc}
        onTimeUpdate={handlePauseVideo}
        className='mb-4 w-full max-w-md rounded-lg shadow-lg'
        controls
        
        />
          
       
        
        
        <div className="w-full mb-4" >
        <Nouislider
        behaviour='tap-drag'
        step={1}
        range={{min:0,max:videoDuration || 2}}
        start={[0,videoDuration || 2]}
        connect
        onUpdate={updateOnSliderChange}
        />
        </div>
        
        
        </>


      )
      
      
      }

      {videoSrc && (
        <video
          ref={videoRef}
          controls
          src={videoSrc}
          className="mb-4 border border-gray-300 rounded-md shadow-sm"
        ></video>
      )}

      {isScriptLoaded ? (
        <Nouislider
          start={[startTime, endTime]}
          range={{ min: 0, max: 100 }}
          connect
          onChange={(values) => {
            setStartTime(parseFloat(values[0]));
            setEndTime(parseFloat(values[1]));
          }}
        />
      ) : (
        <p>Loading FFmpeg...</p>
      )}
    </div>
  );
}

export default App;
