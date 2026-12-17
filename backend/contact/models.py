from django.db import models


class ContactMessage(models.Model):
    STATUS_CHOICES = [
        ("new", "Yangi"),
        ("read", "O'qildi"),
        ("replied", "Javob berildi"),
    ]

    full_name = models.CharField(max_length=150)
    phone = models.CharField(max_length=50, blank=True, default="")
    telegram_username = models.CharField(max_length=100, blank=True, default="")
    email = models.EmailField(blank=True, default="")
    subject = models.CharField(max_length=200)
    message = models.TextField()
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default="new")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.full_name} — {self.subject}"