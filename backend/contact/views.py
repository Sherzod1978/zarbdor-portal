import json
import os
import urllib.request
from rest_framework import generics, permissions
from .models import ContactMessage
from .serializers import ContactMessageCreateSerializer, ContactMessageAdminSerializer


def send_telegram_notification(msg: ContactMessage):
    token = os.environ.get("TELEGRAM_BOT_TOKEN")
    chat_id = os.environ.get("TELEGRAM_CHAT_ID")
    if not token or not chat_id:
        return

    text = (
        f"📩 Yangi murojaat (Zarbdor IM)\n\n"
        f"👤 F.I.Sh.: {msg.full_name}\n"
        f"📞 Telefon: {msg.phone or '—'}\n"
        f"💬 Telegram: {msg.telegram_username or '—'}\n"
        f"📧 Email: {msg.email or '—'}\n"
        f"📌 Mavzu: {msg.subject}\n\n"
        f"📝 Xabar:\n{msg.message}"
    )

    url = f"https://api.telegram.org/bot{token}/sendMessage"
    payload = json.dumps({"chat_id": chat_id, "text": text}).encode("utf-8")
    req = urllib.request.Request(
        url,
        data=payload,
        headers={"Content-Type": "application/json"},
    )
    try:
        with urllib.request.urlopen(req, timeout=5):
            pass
    except Exception as exc:
        print("Telegram xabarnoma xatosi:", exc)


class ContactMessageListCreateView(generics.ListCreateAPIView):
    queryset = ContactMessage.objects.all()

    def get_permissions(self):
        if self.request.method == "POST":
            return [permissions.AllowAny()]
        return [permissions.IsAuthenticated()]

    def get_serializer_class(self):
        if self.request.method == "POST":
            return ContactMessageCreateSerializer
        return ContactMessageAdminSerializer

    def perform_create(self, serializer):
        instance = serializer.save()
        send_telegram_notification(instance)


class ContactMessageDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = ContactMessage.objects.all()
    serializer_class = ContactMessageAdminSerializer
    permission_classes = [permissions.IsAuthenticated]