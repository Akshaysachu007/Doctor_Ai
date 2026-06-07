from sentence_transformers import SentenceTransformer
import chromadb
import os
from openai import OpenAI
from ollama import Client
from chromadb.utils import embedding_functions

model = SentenceTransformer("all-MiniLM-L6-v2")

sentence_transformer_ef = embedding_functions.SentenceTransformerEmbeddingFunction(
    model_name="all-MiniLM-L6-v2"
)

client = chromadb.PersistentClient(path="./chroma_db_storage")

collection = client.get_or_create_collection(name="medical_docs", embedding_function=sentence_transformer_ef)

IS_PRODUCTION = os.getenv("IS_PRODUCTION", "False").lower() == "true"

if IS_PRODUCTION:
    cloud_client = OpenAI(
        base_url="https://api.groq.com/openai/v1",
        api_key=os.getenv("OPENAI_API_KEY")
    )
else:
    OLLAMA_HOST = os.getenv("OLLAMA_HOST", "http://localhost:11434")
    ollama_client = Client(host=OLLAMA_HOST)    
    


def chunk_text(text, chunk_size=500):

    chunks = []

    for i in range(0, len(text), chunk_size):

        chunks.append(text[i : i + chunk_size])

    return chunks


def store_document(document_id, user_id, text):

    chunks = chunk_text(text)
    print("TEXT LENGTH:", len(text))
    print("CHUNKS CREATED:", len(chunks))


    for i, chunk in enumerate(chunks):

        collection.add(ids=[f"{document_id}_{i}"], documents=[chunk] , metadatas =[{
           "user_id": user_id , "document_id": document_id 
        }])
        
    print("Document stored in ChromaDB with ID:", document_id)    

def search_documents(question, user_id, document_id):

    results = collection.query(
        query_texts=[question],
        n_results=3,
        where={
            "$and": [
                {"user_id": user_id},
                {"document_id": int(document_id)}
            ]
        }
    )


    return results

# answer generation
def generate_answer(question, retrieved_chunks):

    context = "\n\n".join(retrieved_chunks)

    prompt = f"""
You are a document question answering system.

Answer ONLY using the information in the context.

Do NOT use your own knowledge.

If the answer is not explicitly present in the context, respond exactly with:

I could not find the answer in the uploaded document.

Context:
{context}

Question:
{question}
"""

    if IS_PRODUCTION:
        response = cloud_client.chat.completions.create(
            model="llama3-8b-8192",
            messages=[{"role": "user", "content": prompt}]
        )
    else:
        response = ollama_client.chat(
            model="llama3", messages=[{"role": "user", "content": prompt}]
        )

    return response["message"]["content"]
