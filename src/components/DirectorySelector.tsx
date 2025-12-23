import React from 'react';

interface DirectorySelectorProps {
  onDirectorySelect: (directory: string) => void;
  selectedDirectory: string;
}

const DirectorySelector: React.FC<DirectorySelectorProps> = ({ onDirectorySelect, selectedDirectory }) => {
  const handleDirectorySelect = () => {
    // Trong môi trường thực tế, sẽ cần API backend hoặc electron để chọn thư mục
    // Hiện tại chỉ dùng input file để demo
    const input = document.createElement('input');
    input.type = 'file';
    input.webkitdirectory = true;
    
    input.onchange = (e) => {
      const files = (e.target as HTMLInputElement).files;
      if (files && files.length > 0) {
        // Lấy đường dẫn thư mục từ file đầu tiên
        const path = files[0].webkitRelativePath.split('/')[0];
        onDirectorySelect(path);
      }
    };
    
    input.click();
  };

  return (
    <div className="directory-selector">
      <h2>Chọn thư mục experiments</h2>
      <div className="directory-input-container">
        <div className="selected-directory">
          {selectedDirectory ? `Đã chọn: ${selectedDirectory}` : 'Chưa chọn thư mục'}
        </div>
        <button onClick={handleDirectorySelect}>
          Chọn thư mục
        </button>
      </div>
    </div>
  );
};

export default DirectorySelector;
