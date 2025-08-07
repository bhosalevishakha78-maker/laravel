import React from 'react';
import './VideoGallery.css';

const VideoGallery = ({ selectedCategory }) => {
  // Sample video data - replace with your actual data
  const videos = {
    'All': [
      { id: 1, title: 'Product Demo 1', thumbnail: 'thumb1.jpg', url: '#' },
      { id: 2, title: 'Product Demo 2', thumbnail: 'thumb2.jpg', url: '#' },
      { id: 3, title: 'Product Demo 3', thumbnail: 'thumb3.jpg', url: '#' },
    ],
    'Electronics': [
      { id: 4, title: 'Electronics Demo 1', thumbnail: 'thumb4.jpg', url: '#' },
      { id: 5, title: 'Electronics Demo 2', thumbnail: 'thumb5.jpg', url: '#' },
    ],
    'Home & Kitchen': [
      { id: 6, title: 'Kitchen Gadget', thumbnail: 'thumb6.jpg', url: '#' },
    ],
    // Add other categories...
  };

  const displayedVideos = videos[selectedCategory] || videos['All'];

  return (
    <div className="video-gallery">
      <h2 className="gallery-title">{selectedCategory} Videos</h2>
      <div className="video-grid">
        {displayedVideos.map((video) => (
          <div key={video.id} className="video-card">
            <a href={video.url} className="video-link">
              <div className="video-thumbnail">
                <img src={video.thumbnail} alt={video.title} />
                <div className="play-icon">▶</div>
              </div>
              <h3 className="video-title">{video.title}</h3>
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VideoGallery;