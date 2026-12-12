import os
from rest_framework import serializers
from .models import Achievement


class AchievementSerializer(serializers.ModelSerializer):
    file_url = serializers.SerializerMethodField(read_only=True)
    file_type = serializers.SerializerMethodField(read_only=True)

    class Meta:
        model = Achievement
        fields = [
            "id",
            "full_name",
            "owner_type",
            "title",
            "subject",
            "result",
            "awarded_date",
            "organization",
            "verification_url",
            "document_file",
            "file_url",
            "file_type",
            "note",
            "status",
            "created_at",
            "updated_at",
        ]
        read_only_fields = ["id", "created_at", "updated_at"]

    def get_file_url(self, obj):
        if not obj.document_file:
            return ""
        request = self.context.get("request")
        url = obj.document_file.url
        return request.build_absolute_uri(url) if request and url.startswith("/") else url

    def get_file_type(self, obj):
        if not obj.document_file:
            return ""
        ext = os.path.splitext(obj.document_file.name)[1].lower()
        if ext == ".pdf":
            return "pdf"
        if ext in {".jpg", ".jpeg", ".png", ".webp"}:
            return "image"
        return "file"

    def validate(self, attrs):
        instance = getattr(self, "instance", None)

        url = attrs.get("verification_url", getattr(instance, "verification_url", ""))
        doc_file = attrs.get("document_file", getattr(instance, "document_file", None))

        has_url = bool(url and str(url).strip())
        has_file = bool(doc_file)

        if not has_url and not has_file:
            raise serializers.ValidationError(
                "Havola (verification_url) yoki fayl (document_file — PDF/rasm) kiritilishi shart."
            )

        if doc_file and hasattr(doc_file, "size"):
            max_bytes = 10 * 1024 * 1024  # 10 MB
            if doc_file.size > max_bytes:
                raise serializers.ValidationError("Fayl hajmi 10 MB dan oshmasligi kerak.")

        return attrs