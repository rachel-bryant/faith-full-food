import { useState } from "react";

function Video({ title, video, videoSrc, className, className2 }) {
    const [playing, setPlaying] = useState(false);
    
    function playVideo() {
        setPlaying(true);
    }

    return (
        <>
        <div className={`video-block ${className2}`}>
            {title && <p>{ title }</p>}
            <div className={`video ${className}`}>
                {!playing && (
                    <>
                    <img src={videoSrc} className={`thumbnail`}/>
                    <button className="play-btn" onClick={playVideo}>&#9658;</button>
                    </>
                )}

                {playing && (
                    <iframe src={`${video}?autoplay=1`} allow="autoplay; fullscreen" allowFullScreen></iframe>
                )}
            </div>
        </div>
        </>
    )
}

export default Video;