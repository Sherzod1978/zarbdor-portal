from django.urls import path
from .views import ContactMessageListCreateView, ContactMessageDetailView

urlpatterns = [
    path("api/messages/", ContactMessageListCreateView.as_view(), name="contact-messages"),
    path("api/messages/<int:pk>/", ContactMessageDetailView.as_view(), name="contact-message-detail"),
]