from django.db import models


class Patient(models.Model):
    full_name = models.CharField(max_length=120)
    date_of_birth = models.DateField()
    email = models.EmailField(unique=True)
    glucose = models.FloatField()
    haemoglobin = models.FloatField()
    cholesterol = models.FloatField()
    remarks = models.CharField(max_length=80, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-created_at"]
        indexes = [
            models.Index(fields=["full_name"]),
            models.Index(fields=["email"]),
            models.Index(fields=["remarks"]),
        ]

    def __str__(self):
        return f"{self.full_name} ({self.email})"
