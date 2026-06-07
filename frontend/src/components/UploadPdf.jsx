import {useState} from 'react';
import api from '../api';
import '../styles/UploadPdf.css';


function UploadPdf(){
    const[file , setFile] = useState(null);

    const uploadFile = async () => {
        const formdata = new FormData();
        formdata.append('pdf', file);
        formdata.append('title', file.name);

        const token = localStorage.getItem('access_token');

        try{
            const response = await api.post('/upload/', formdata, {
                headers:{
                    'Content-Type': 'multipart/form-data',
                    'Authorization': `Bearer ${token}`,
                }
            });

            console.log(response.data);
            alert('File uploaded successfully!');
        }catch(error){
            console.error('Error uploading file:', error);
            alert('Failed to upload file.');
        }
    };

   return(
  <div className="upload-pdf-container">
    <h1 className="upload-pdf-title">Upload PDF</h1>
    
    <label className="upload-pdf-label">
      <input
        className="upload-pdf-input"
        type="file"
        accept=".pdf"
        onChange={(e) => setFile(e.target.files[0])}
      />
      <div className="upload-pdf-icon">📄</div>
      <div className="upload-pdf-text">Click to upload or drag & drop</div>
      <div className="upload-pdf-subtext">PDF files only</div>
    </label>
    
    {file && (
      <div className="upload-file-name">
        Selected: {file.name}
      </div>
    )}
    
    <button className="upload-pdf-button" onClick={uploadFile}>
      Upload
    </button>
  </div>
);

}

export default UploadPdf;

