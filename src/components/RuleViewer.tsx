import React, { useState, useEffect } from 'react';

interface VideoFile {
  id: string;
  name: string;
  path: string;
  fullPath: string;
  type: 'false-negative' | 'true-negative';
  videoPath: string; // Thêm đường dẫn tương đối để hiển thị video
}

interface RuleViewerProps {
  experimentsPath: string;
}

const RuleViewer: React.FC<RuleViewerProps> = ({ experimentsPath }) => {
  const [rooms, setRooms] = useState<string[]>([]);
  const [selectedRoom, setSelectedRoom] = useState<string>('');
  const [selectedType, setSelectedType] = useState<'false-negative' | 'true-negative'>('false-negative');
  const [videos, setVideos] = useState<VideoFile[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  // Trong môi trường thực tế, hàm này sẽ gọi API backend để đọc thư mục
  const scanVideosInDirectory = async (directory: string, type: 'false-negative' | 'true-negative'): Promise<VideoFile[]> => {
    try {
      // Giả lập việc quét thư mục - trong thực tế sẽ gọi API backend
      // Dữ liệu mẫu dựa trên cấu trúc thư mục thực tế
      
      // Mock dữ liệu cho False Negative
      const falseNegativeVideos: VideoFile[] = [
        {
          id: '1760413047',
          name: '1760413047.mp4',
          path: 'linfox_DCBD-192_168_253_10/72f41529-33af-4e75-9cdb-3112329f67f5_llava_True',
          fullPath: 'linfox_DCBD-192_168_253_10/72f41529-33af-4e75-9cdb-3112329f67f5_llava_True/1760413047.mp4',
          type: 'false-negative',
          videoPath: '/videos/1760413047.mp4' // Đường dẫn tương đối trong web
        },
        {
          id: '1760573133',
          name: '1760573133.mp4',
          path: 'linfox_DCBD-192_168_253_10/eeb371d7-146b-43a5-8a5e-abb491e2965f_llava_True',
          fullPath: 'linfox_DCBD-192_168_253_10/eeb371d7-146b-43a5-8a5e-abb491e2965f_llava_True/1760573133.mp4',
          type: 'false-negative',
          videoPath: '' // Không có trong thư mục public
        },
        {
          id: '1760915270',
          name: '1760915270.mp4',
          path: 'linfox_DCBD-192_168_253_9/0044d85d-9065-4dbe-a1ac-5ff36f64425a_llava_True',
          fullPath: 'linfox_DCBD-192_168_253_9/0044d85d-9065-4dbe-a1ac-5ff36f64425a_llava_True/1760915270.mp4',
          type: 'false-negative',
          videoPath: '' // Không có trong thư mục public
        },
        {
          id: '1760753676',
          name: '1760753676.mp4',
          path: 'linfox_DCBD-192_168_253_9/2a249839-68a6-4296-b8a7-33ee91acbaeb_llava_True',
          fullPath: 'linfox_DCBD-192_168_253_9/2a249839-68a6-4296-b8a7-33ee91acbaeb_llava_True/1760753676.mp4',
          type: 'false-negative',
          videoPath: '/videos/1760753676.mp4' // Đường dẫn tương đối trong web
        },
        {
          id: '1760857986',
          name: '1760857986.mp4',
          path: 'linfox_DCBD-192_168_253_9/365c165f-f6cb-46e8-9748-de009b0f1423_llava_True',
          fullPath: 'linfox_DCBD-192_168_253_9/365c165f-f6cb-46e8-9748-de009b0f1423_llava_True/1760857986.mp4',
          type: 'false-negative',
          videoPath: '' // Không có trong thư mục public
        },
        {
          id: '1760151480',
          name: '1760151480.mp4',
          path: 'linfox_DCBD-192_168_253_9/4d6aef9f-2d97-42da-8dfe-98b42ce43f0c_llava_True',
          fullPath: 'linfox_DCBD-192_168_253_9/4d6aef9f-2d97-42da-8dfe-98b42ce43f0c_llava_True/1760151480.mp4',
          type: 'false-negative',
          videoPath: '/videos/1760151480.mp4' // Đường dẫn tương đối trong web
        },
        {
          id: '1760872146',
          name: '1760872146.mp4',
          path: 'linfox_DCBD-192_168_253_9/65d9e574-b07e-4a4e-8aec-ba6663bf8d0c_llava_True',
          fullPath: 'linfox_DCBD-192_168_253_9/65d9e574-b07e-4a4e-8aec-ba6663bf8d0c_llava_True/1760872146.mp4',
          type: 'false-negative',
          videoPath: '/videos/1760872146.mp4' // Đường dẫn tương đối trong web
        },
        {
          id: '1761117654',
          name: '1761117654.mp4',
          path: 'linfox_DCBD-192_168_253_9/b721d085-dee9-4a86-abb1-6868efecb1d7_llava_True',
          fullPath: 'linfox_DCBD-192_168_253_9/b721d085-dee9-4a86-abb1-6868efecb1d7_llava_True/1761117654.mp4',
          type: 'false-negative',
          videoPath: '' // Không có trong thư mục public
        }
      ];
      
      // Mock dữ liệu cho True Negative
      const trueNegativeVideos: VideoFile[] = [
        {
          id: '1760052925',
          name: '1760052925.mp4',
          path: 'linfox_DCBD-192_168_253_10/4d2dda0f-d010-4d28-82a7-8ef050eb0065_llava_True',
          fullPath: 'linfox_DCBD-192_168_253_10/4d2dda0f-d010-4d28-82a7-8ef050eb0065_llava_True/1760052925.mp4',
          type: 'true-negative',
          videoPath: '' // Không có trong thư mục public
        },
        {
          id: '1760137732',
          name: '1760137732.mp4',
          path: 'linfox_DCBD-192_168_253_10/8b8f9008-c6b5-4a4e-b67b-dd82f82672b1_llava_True',
          fullPath: 'linfox_DCBD-192_168_253_10/8b8f9008-c6b5-4a4e-b67b-dd82f82672b1_llava_True/1760137732.mp4',
          type: 'true-negative',
          videoPath: '' // Không có trong thư mục public
        },
        {
          id: '1761374710',
          name: '1761374710.mp4',
          path: 'linfox_DCBD-192_168_253_9/8b3046d9-5dd6-44a5-95e9-3f1e1c0d5f24_llava_True',
          fullPath: 'linfox_DCBD-192_168_253_9/8b3046d9-5dd6-44a5-95e9-3f1e1c0d5f24_llava_True/1761374710.mp4',
          type: 'true-negative',
          videoPath: '' // Không có trong thư mục public
        },
        {
          id: '1760314414',
          name: '1760314414.mp4',
          path: 'linfox_DCBD-192_168_253_9/a64c306c-9f02-4fea-a42f-7cf3e7c192af_llava_True',
          fullPath: 'linfox_DCBD-192_168_253_9/a64c306c-9f02-4fea-a42f-7cf3e7c192af_llava_True/1760314414.mp4',
          type: 'true-negative',
          videoPath: '/videos/1760314414.mp4' // Đường dẫn tương đối trong web
        }
      ];
      
      // Trả về danh sách video theo type
      return type === 'false-negative' 
        ? falseNegativeVideos
        : trueNegativeVideos;
    } catch (err) {
      throw new Error('Không thể quét thư mục video');
    }
  };

  useEffect(() => {
    const loadRooms = async () => {
      setLoading(true);
      setError('');
      
      try {
        // Trong môi trường thực tế, đây sẽ là API call để lấy danh sách phòng
        // Hiện tại giả lập dữ liệu từ cấu trúc thư mục thực tế
        const mockRooms = ['HM05']; // Chỉ có HM05 trong thực tế
        setRooms(mockRooms);
        if (mockRooms.length > 0) {
          setSelectedRoom(mockRooms[0]);
        }
      } catch (err) {
        setError('Không thể tải danh sách phòng. Vui lòng kiểm tra lại đường dẫn thư mục.');
      } finally {
        setLoading(false);
      }
    };

    if (experimentsPath) {
      loadRooms();
    }
  }, [experimentsPath]);

  useEffect(() => {
    const loadVideos = async () => {
      if (!selectedRoom) return;
      
      setLoading(true);
      setError('');
      
      try {
        const videos = await scanVideosInDirectory(selectedRoom, selectedType);
        setVideos(videos);
      } catch (err) {
        setError(`Không thể tải danh sách video cho ${selectedType}.`);
      } finally {
        setLoading(false);
      }
    };

    loadVideos();
  }, [selectedRoom, selectedType]);

  const handleRoomChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedRoom(e.target.value);
  };

  const handleTypeChange = (type: 'false-negative' | 'true-negative') => {
    setSelectedType(type);
  };

  if (!experimentsPath) {
    return <div className="viewer-message">Vui lòng chọn thư mục experiments trước.</div>;
  }

  if (loading) {
    return <div className="viewer-message">Đang tải dữ liệu...</div>;
  }

  if (error) {
    return <div className="viewer-message error">{error}</div>;
  }

  return (
    <div className="rule-viewer">
      <h2>Kết quả Rule</h2>
      
      <div className="selector-container">
        <div className="room-selector">
          <label htmlFor="room-select">Chọn Room:</label>
          <select 
            id="room-select"
            value={selectedRoom} 
            onChange={handleRoomChange}
          >
            {rooms.map(room => (
              <option key={room} value={room}>{room}</option>
            ))}
          </select>
        </div>
        
        <div className="type-selector">
          <label>Chọn loại:</label>
          <div className="type-buttons">
            <button
              className={selectedType === 'false-negative' ? 'active' : ''}
              onClick={() => handleTypeChange('false-negative')}
            >
              False Negative
            </button>
            <button
              className={selectedType === 'true-negative' ? 'active' : ''}
              onClick={() => handleTypeChange('true-negative')}
            >
              True Negative
            </button>
          </div>
        </div>
      </div>
      
      {videos.length === 0 ? (
        <div className="viewer-message">Không tìm thấy video nào.</div>
      ) : (
        <div className="video-list">
          <h3>{`Danh sách video (${selectedType === 'false-negative' ? 'False Negative' : 'True Negative'})`}</h3>
          <div className="video-note">
            <strong>Lưu ý:</strong> 
            <div>
              - Trong môi trường thực tế, cần sao chép các video từ thư mục experiments vào thư mục public/videos để có thể xem được.
            </div>
            <div>
              - Hiện tại có 5 video mẫu được sao chép để demo.
            </div>
          </div>
          {videos.map(video => (
            <div key={video.id} className="video-item">
              <div className="video-info">
                <div className="video-name">{video.name}</div>
                <div className="video-path">{video.fullPath}</div>
              </div>
              <div className="video-player">
                {video.videoPath ? (
                  // Chỉ hiển thị video player nếu có videoPath (đã được sao chép vào public/videos)
                  <video controls width="320" height="240">
                    <source src={video.videoPath} type="video/mp4" />
                    Trình duyệt của bạn không hỗ trợ thẻ video.
                  </video>
                ) : (
                  // Hiển thị placeholder cho các video chưa được sao chép
                  <div className="video-placeholder">
                    <div className="placeholder-icon">▶</div>
                    <div className="placeholder-text">
                      {`Video: ${video.name}`}
                    </div>
                    <div className="placeholder-info">
                      Video chưa được sao chép vào thư mục public/videos
                    </div>
                    <div className="placeholder-path">
                      {`Đường dẫn gốc: Test_Fullflow_v2.5.3.0/${selectedRoom}/${selectedType === 'false-negative' ? 'False_Negative' : 'True_Negative'}/${video.fullPath}`}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RuleViewer;