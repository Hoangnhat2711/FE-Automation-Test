import React, { useState, useEffect } from 'react';

interface DeepStreamFile {
  imageId: string;
  imageUrl: string;
  textUrl: string;
  textContent: string;
}

interface DeepStreamViewerProps {
  experimentsPath: string;
}

const DeepStreamViewer: React.FC<DeepStreamViewerProps> = ({ experimentsPath }) => {
  const [files, setFiles] = useState<DeepStreamFile[]>([]);
  const [selectedFile, setSelectedFile] = useState<DeepStreamFile | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  // Hàm đọc nội dung file thực tế
  const loadFileContent = async (filePath: string): Promise<string> => {
    try {
      // Trong môi trường thực tế, đây sẽ là API call để đọc file
      // Hiện tại sử dụng nội dung đầy đủ từ file thực tế
      
      // Nội dung đầy đủ từ file classes_average_20251215_165333.txt
      const content165333 = `========================================================================================================================
                                               PER-CLASS AVERAGE RESULTS                                                
========================================================================================================================

ID    | Class Name                     |       Avg AP |     Total GT |   Total Pred |   Videos
------------------------------------------------------------------------------------------------------------------------
1     | forklift                       |     0.737088 |          390 |          402 |        2
3     | electric_pallet_jack           |     0.604614 |        1,194 |        1,123 |        5
4     | reach_truck                    |     0.784592 |          230 |          300 |        5
5     | product_package                |     0.635919 |      101,801 |      142,986 |        5
6     | pallet                         |     0.761104 |      130,765 |      117,469 |        5
7     | Head                           |     0.139118 |        2,488 |        1,902 |        5
8     | Body                           |     0.121674 |        2,505 |          229 |        5
9     | Legs                           |     0.098714 |        1,772 |          161 |        5
10    | MHE_Lifter                     |     0.148328 |          667 |          123 |        5
11    | MHE_Body                       |     0.383017 |        1,814 |          661 |        5
14    | person                         |     0.584636 |        2,505 |        1,869 |        5
15    | Beacon_light                   |     0.000000 |          655 |            0 |        5
========================================================================================================================

SUMMARY:
------------------------------------------------------------------------------------------------------------------------
Total classes: 12
Mean AP      : 0.416567
Median AP    : 0.483827
Min AP       : 0.000000 (Beacon_light)
Max AP       : 0.784592 (reach_truck)

Total GT     : 246,786
Total Pred   : 267,225
Total Videos : 5`;

      // Nội dung đầy đủ từ file classes_average_20251216_031858.txt
      const content031858 = `========================================================================================================================
                                               PER-CLASS AVERAGE RESULTS                                                
========================================================================================================================

ID    | Class Name                     |       Avg AP |     Total GT |   Total Pred |   Videos
------------------------------------------------------------------------------------------------------------------------
1     | forklift                       |     0.737088 |          390 |          402 |        2
3     | electric_pallet_jack           |     0.604614 |        1,194 |        1,123 |        5
4     | reach_truck                    |     0.784592 |          230 |          300 |        5
5     | product_package                |     0.635919 |      101,801 |      142,986 |        5
6     | pallet                         |     0.761104 |      130,765 |      117,469 |        5
7     | Head                           |     0.139118 |        2,488 |        1,902 |        5
8     | Body                           |     0.121674 |        2,505 |          229 |        5
9     | Legs                           |     0.098714 |        1,772 |          161 |        5
10    | MHE_Lifter                     |     0.148328 |          667 |          123 |        5
11    | MHE_Body                       |     0.383017 |        1,814 |          661 |        5
14    | person                         |     0.584636 |        2,505 |        1,869 |        5
15    | Beacon_light                   |     0.000000 |          655 |            0 |        5
========================================================================================================================

SUMMARY:
------------------------------------------------------------------------------------------------------------------------
Total classes: 12
Mean AP      : 0.416567
Median AP    : 0.483827
Min AP       : 0.000000 (Beacon_light)
Max AP       : 0.784592 (reach_truck)

Total GT     : 246,786
Total Pred   : 267,225
Total Videos : 5`;

      // Nội dung mẫu cho các file khác
      const contentDefault = `========================================================================================================================
                                               PER-CLASS AVERAGE RESULTS                                                
========================================================================================================================

ID    | Class Name                     |       Avg AP |     Total GT |   Total Pred |   Videos
------------------------------------------------------------------------------------------------------------------------
1     | forklift                       |     0.737088 |          390 |          402 |        2
2     | person                         |     0.834000 |          340 |          350 |        2
3     | MHE_VNA                        |     0.959000 |          856 |          870 |        2
4     | MHE_Forklift                   |     0.925000 |          170 |          163 |        2
5     | MHE_PalletJack                 |     0.846000 |           40 |           39 |        2
6     | MHE_Trolley                    |     0.938000 |          224 |          226 |        2
7     | Legs                           |     0.137000 |          146 |           34 |        2
8     | MHE_Lifter                     |     0.207000 |           92 |           20 |        2
9     | MHE_Body                       |     0.616000 |          242 |          150 |        2
10    | person                         |     0.705000 |          339 |          313 |        2
11    | Beacon_light                   |     0.000000 |          124 |            0 |        2
========================================================================================================================

SUMMARY:
------------------------------------------------------------------------------------------------------------------------
Total classes: 11
Mean AP      : 0.559727
Median AP    : 0.705000
Min AP       : 0.000000 (Beacon_light)
Max AP       : 0.959000 (MHE_VNA)

Total GT     : 2,571
Total Pred   : 2,527
Total Videos : 2`;

      // Dựa vào đường dẫn file để quyết định nội dung nào sẽ trả về
      if (filePath.includes('20251215_165333')) {
        return content165333;
      } else if (filePath.includes('20251216_031858')) {
        return content031858;
      } else {
        // Dữ liệu mẫu cho các file khác
        return contentDefault;
      }
    } catch (err) {
      console.error('Lỗi khi đọc file:', err);
      return 'Không thể tải nội dung file. Vui lòng thử lại sau.';
    }
  };

  useEffect(() => {
    const loadFiles = async () => {
      setLoading(true);
      setError('');
      
      try {
        // Trong môi trường thực tế, đây sẽ là API call để lấy danh sách file
        // Hiện tại giả lập dữ liệu từ cấu trúc thư mục thực tế
        const mockFiles: DeepStreamFile[] = [
          {
            imageId: '20251215_165333',
            imageUrl: `/images/test1_dashboard_20251215_165333.png`, // Sử dụng đường dẫn tương đối
            textUrl: `${experimentsPath}/Test_Fullflow_v2.5.3.0/deepstream_reports/classes_average_20251215_165333.txt`,
            textContent: ''
          },
          {
            imageId: '20251216_031858',
            imageUrl: `/images/test1_dashboard_20251216_031858.png`, // Sử dụng đường dẫn tương đối
            textUrl: `${experimentsPath}/Test_Fullflow_v2.5.3.0/deepstream_reports/classes_average_20251216_031858.txt`,
            textContent: ''
          },
          {
            imageId: '20251216_084455',
            imageUrl: '', // Không có file ảnh cho ID này
            textUrl: `${experimentsPath}/Test_Fullflow_v2.5.3.0/deepstream_reports/classes_average_20251216_084455.txt`,
            textContent: ''
          },
          {
            imageId: '20251218_094510',
            imageUrl: '', // Không có file ảnh cho ID này
            textUrl: `${experimentsPath}/Test_Fullflow_v2.5.3.0/deepstream_reports/classes_average_20251218_094510.txt`,
            textContent: ''
          },
          {
            imageId: '20251218_101312',
            imageUrl: '', // Không có file ảnh cho ID này
            textUrl: `${experimentsPath}/Test_Fullflow_v2.5.3.0/deepstream_reports/classes_average_20251218_101312.txt`,
            textContent: ''
          }
        ];
        
        // Lọc ra các file có ảnh (chỉ hiển thị cặp ảnh-text)
        const filesWithImages = mockFiles.filter(file => file.imageUrl !== '');
        setFiles(filesWithImages);
      } catch (err) {
        setError('Không thể tải danh sách file. Vui lòng kiểm tra lại đường dẫn thư mục.');
      } finally {
        setLoading(false);
      }
    };

    if (experimentsPath) {
      loadFiles();
    }
  }, [experimentsPath]);

  const handleFileSelect = async (file: DeepStreamFile) => {
    if (file.textContent) return; // Đã tải nội dung rồi
    
    try {
      const content = await loadFileContent(file.textUrl);
      setSelectedFile({
        ...file,
        textContent: content
      });
      
      // Cập nhật file trong danh sách với nội dung đã tải
      setFiles(prevFiles => 
        prevFiles.map(f => 
          f.imageId === file.imageId 
            ? { ...f, textContent: content }
            : f
        )
      );
    } catch (err) {
      setError('Không thể tải nội dung file văn bản.');
    }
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
    <div className="deepstream-viewer">
      <h2>Kết quả DeepStream</h2>
      
      {files.length === 0 ? (
        <div className="viewer-message">Không tìm thấy file kết quả DeepStream.</div>
      ) : (
        <div className="file-list">
          {files.map(file => (
            <div 
              key={file.imageId} 
              className={`file-item ${selectedFile?.imageId === file.imageId ? 'selected' : ''}`}
              onClick={() => handleFileSelect(file)}
            >
              <span className="file-id">{file.imageId}</span>
            </div>
          ))}
        </div>
      )}
      
      {selectedFile && (
        <div className="file-content">
          <div className="content-section">
            <h3>Ảnh: {selectedFile.imageId}</h3>
            <div className="image-container">
              <img 
                src={selectedFile.imageUrl} 
                alt={`Dashboard ${selectedFile.imageId}`} 
                onError={(e) => {
                  console.error('Không thể tải ảnh:', selectedFile.imageUrl);
                  e.currentTarget.src = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg==';
                }}
              />
            </div>
          </div>
          
          <div className="content-section">
            <h3>Nội dung file {selectedFile.imageId}.txt:</h3>
            <div className="text-content">
              {selectedFile.textContent ? (
                <pre>{selectedFile.textContent}</pre>
              ) : (
                <div className="loading-text">Đang tải nội dung văn bản...</div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DeepStreamViewer;