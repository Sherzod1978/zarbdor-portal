from rest_framework import status, viewsets
from rest_framework.decorators import action
from rest_framework.parsers import FormParser, JSONParser, MultiPartParser
from rest_framework.permissions import AllowAny, IsAdminUser
from rest_framework.response import Response
from .models import Achievement
from .serializers import AchievementSerializer


class AchievementViewSet(viewsets.ModelViewSet):
    serializer_class = AchievementSerializer
    parser_classes = [MultiPartParser, FormParser, JSONParser]

    def get_permissions(self):
        if self.action in ["list", "retrieve", "stats"]:
            return [AllowAny()]
        return [IsAdminUser()]

    def get_queryset(self):
        qs = Achievement.objects.all()

        # Oddiy (admin bo'lmagan) foydalanuvchilar faqat tasdiqlangan yutuqlarni ko'radi
        if not (self.request.user and self.request.user.is_staff):
            qs = qs.filter(status="approved")
        else:
            status_param = self.request.query_params.get("status")
            if status_param:
                qs = qs.filter(status=status_param)

        owner_type = self.request.query_params.get("owner_type")
        if owner_type in {"student", "teacher"}:
            qs = qs.filter(owner_type=owner_type)

        search = self.request.query_params.get("search", "").strip()
        if search:
            qs = (
                qs.filter(full_name__icontains=search)
                | qs.filter(title__icontains=search)
                | qs.filter(subject__icontains=search)
                | qs.filter(organization__icontains=search)
            )

        return qs

    @action(detail=True, methods=["post"], permission_classes=[IsAdminUser])
    def approve(self, request, pk=None):
        achievement = self.get_object()
        achievement.status = "approved"
        achievement.save(update_fields=["status", "updated_at"])
        serializer = self.get_serializer(achievement)
        return Response(serializer.data, status=status.HTTP_200_OK)

    @action(detail=False, methods=["get"], permission_classes=[AllowAny])
    def stats(self, request):
        approved_qs = Achievement.objects.filter(status="approved")
        return Response(
            {
                "total": approved_qs.count(),
                "students": approved_qs.filter(owner_type="student").count(),
                "teachers": approved_qs.filter(owner_type="teacher").count(),
            }
        )