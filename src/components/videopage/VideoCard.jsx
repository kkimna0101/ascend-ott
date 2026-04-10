import { IoPlayCircle } from "react-icons/io5";
import { Link } from "react-router-dom";

const VideoCard = ({ id, img, title, time, type }) => {
  return (
    <Link to="/video/1" className="video-card" style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
      <div className="thumb">
        <img src={img} alt={title} />

        {/* 1분 Clip일 때만 재생 버튼 아이콘 표시 */}
        {type === "clip" && (
          <div className="play-icon">
            <IoPlayCircle />
          </div>
        )}

        {time && <span className="time">{time}</span>}
      </div>

      <p className="title">{title}</p>
    </Link>
  );
};

export default VideoCard;
