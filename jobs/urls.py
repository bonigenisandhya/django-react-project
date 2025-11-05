from django.urls import path
from .views import JobListCreateView

urlpatterns = [
    path('api/jobs/', JobListCreateView.as_view(), name='job-list-create'),
]
