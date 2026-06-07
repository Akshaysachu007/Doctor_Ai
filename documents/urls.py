from django.urls import path
from .views import home , file_upload , file_list , ask_question , delete_document , register

urlpatterns = [
    path('', home),
    path('upload/', file_upload),
    path('files/', file_list),
    path('ask/', ask_question),
    path('delete/<int:document_id>/', delete_document),
    path('register/', register),
]