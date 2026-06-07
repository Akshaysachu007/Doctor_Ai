import { useEffect, useState } from "react";
import api from "../api";
import '../styles/DocumentList.css';
import { FaSearch, FaTrash } from 'react-icons/fa';

function DocumentList({ selectedDocument, setSelectedDocument }) {


    const [documents, setDocuments] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");



    const fetchDocuments = async () => {

        const token =
            localStorage.getItem("access_token");

        try {

            const response = await api.get(
                "/files/",
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

            setDocuments(response.data);

        } catch (error) {

            console.log(error);

        }
    };

    useEffect(() => {
        const load = async () => {
            await fetchDocuments();
        };

        load();
    }, []);


    const filteredDocuments = documents.filter((doc) =>
        doc.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const deleteDocument = async (id) => {
        const token = localStorage.getItem("access_token");
        try {
            await api.delete(
                `/delete/${id}/`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            )

            setDocuments((prev) => prev.filter((doc) => doc.id !== id));

            if (selectedDocument === id) {
                setSelectedDocument(null);
            }

        } catch (error) {
            console.log(error);
        }
    }




    return (
        <div className="sidebar">
            <h2 className="sidebar-title">Select a Document</h2>
            <div className="search-container">
                <FaSearch className="search-icon" />
                <input
                    type="text"
                    placeholder="Search documents..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
            <div className="document-list">
                {filteredDocuments.map((doc) => (
                    <div key={doc.id}
                        onClick={() => setSelectedDocument(doc.id)}
                        className={`document-item ${selectedDocument === doc.id ? 'active' : ''}`}>
                        <span className="doc-title">{doc.title}</span>
                        <button className="delete-button" onClick={(e) => {
                            e.stopPropagation();
                            deleteDocument(doc.id);
                        }}>
                            <FaTrash />
                        </button>
                    </div>

                ))}
            </div>
        </div>


    );

}


export default DocumentList;