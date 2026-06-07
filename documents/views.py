
import chromadb
from django.shortcuts import render
from django.http import HttpResponse
from rest_framework.decorators import api_view
from rest_framework.response import Response
from pypdf import PdfReader
from .models import Document
from .serializers import DocumentSerializer
from django.shortcuts import get_object_or_404
from .ai_utils import store_document , generate_answer , search_documents , collection
from django.contrib.auth.models import User
from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from rest_framework.decorators import (
    api_view,
    permission_classes
)


# Create your views here.
def home(request):
    
    return HttpResponse("Hello, World! This is the home page of the documents app.")


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def file_upload(request):
    user_id = request.user.id
    serializer = DocumentSerializer(data=request.data)

    if serializer.is_valid():

        document = serializer.save(
            user = request.user
        )

        pdf_path = document.pdf.path

        reader = PdfReader(pdf_path)

        text = ""

        for page in reader.pages:
            page_text = page.extract_text()

            if page_text:
                text += page_text

        document.extracted_text = text
        document.save()

        store_document(
            document.id,
            user_id,
            document.extracted_text
        )
        
        
        
        return Response({
            "message": "PDF uploaded successfully"
        })
    
    print(serializer.errors)
    
    return Response(
        serializer.errors,
        status=400
    )
    
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def file_list(request):
    if request.method == 'GET':
        documents = Document.objects.filter(user=request.user)
        serializer = DocumentSerializer(documents, many=True)
        return Response(serializer.data)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def ask_question(request):
    user_id = request.user.id
    question = request.data.get('question')
    document_id = request.data.get('document_id')

    results = search_documents(question, user_id, document_id)

    chunks = results['documents'][0]

    answer = generate_answer(
        question,
        chunks
    )

    return Response({
        'answer': answer
    })
    

@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def delete_document(request, document_id):

   document = get_object_or_404(Document, id=document_id, user=request.user)
   
   
   
   try:
       collection.delete(ids=[str(document_id)])
   except Exception as e:
        print("Error deleting from ChromaDB: ", e)
   
   document.delete()
   
   return Response({
       "message": "Document deleted successfully"
   })
    
 #user registration view   
@api_view(['POST'])
def register(request):

    username = request.data.get('username')

    password = request.data.get('password')
    
    print("DATA: ", request.data)
    
    if User.objects.filter(username=username).exists():
        return Response({
            "message": "Username already exists"
        }, status=status.HTTP_400_BAD_REQUEST ,
            )
        
    User.objects.create_user(
        username=username,
        password=password
    )    
    return Response({
        "message": "User created successfully"
    })    