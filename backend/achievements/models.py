from django.core.exceptions import ValidationError
from django.core.validators import FileExtensionValidator
from django.db import models


def achievement_file_path(instance, filename):
    owner = instance.owner_type or "general"
    year = instance.awarded_date.year if instance.awarded_date else "unknown"
    return f"achievements/{owner}/{year}/{filename}"


class Achievement(models.Model):
    OWNER_CHOICES = [
        ("student", "O‘quvchi"),
        ("teacher", "O‘qituvchi"),
    ]

    STATUS_CHOICES = [
        ("draft", "Qoralama"),
        ("pending", "Tekshirilmoqda"),
        ("approved", "Tasdiqlangan"),
    ]

    full_name = models.CharField("Ism-familiya", max_length=200)
    owner_type = models.CharField("Toifasi", max_length=20, choices=OWNER_CHOICES, default="student")
    title = models.CharField("Yutuq nomi", max_length=255)
    subject = models.CharField("Fan yoki yo‘nalish", max_length=120, blank=True)
    result = models.CharField("Natija", max_length=120, blank=True)
    awarded_date = models.DateField("Sana", null=True, blank=True)
    organization = models.CharField("Tashkilot", max_length=200, blank=True)

    # 1-o'rinda: rasmiy havola
    verification_url = models.URLField("Havola", max_length=500, blank=True, null=True)

    # 2-o'rinda: havola bo'lmasa PDF yoki rasm
    document_file = models.FileField(
        "Fayl (PDF / Rasm)",
        upload_to=achievement_file_path,
        validators=[FileExtensionValidator(["pdf", "jpg", "jpeg", "png", "webp"])],
        blank=True,
        null=True,
    )

    note = models.TextField("Izoh", blank=True)
    status = models.CharField("Holati", max_length=20, choices=STATUS_CHOICES, default="pending")

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-awarded_date", "-created_at"]
        verbose_name = "Yutuq"
        verbose_name_plural = "Yutuqlar"

    def clean(self):
        has_url = bool(self.verification_url and self.verification_url.strip())
        has_file = bool(self.document_file)
        if not has_url and not has_file:
            raise ValidationError(
                "Sertifikat/diplom havolasini kiriting; agar havola bo'lmasa, PDF yoki rasm fayl yuklang."
            )

    def save(self, *args, **kwargs):
        self.full_clean()
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.full_name} — {self.title}"