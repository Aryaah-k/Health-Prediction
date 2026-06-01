from django.utils import timezone
from rest_framework import serializers

from .ml_service import predict_health_risk
from .models import Patient


class PatientSerializer(serializers.ModelSerializer):
    class Meta:
        model = Patient
        fields = [
            "id",
            "full_name",
            "date_of_birth",
            "email",
            "glucose",
            "haemoglobin",
            "cholesterol",
            "remarks",
            "created_at",
            "updated_at",
        ]
        read_only_fields = ["id", "remarks", "created_at", "updated_at"]

    def validate_full_name(self, value):
        value = value.strip()
        if not value:
            raise serializers.ValidationError("Full name is required.")
        return value

    def validate_date_of_birth(self, value):
        if value > timezone.localdate():
            raise serializers.ValidationError("Date of birth cannot be in the future.")
        return value

    def validate_email(self, value):
        value = value.lower().strip()
        queryset = Patient.objects.filter(email__iexact=value)
        if self.instance:
            queryset = queryset.exclude(pk=self.instance.pk)
        if queryset.exists():
            raise serializers.ValidationError("A patient with this email already exists.")
        return value

    def validate(self, attrs):
        numeric_fields = ["glucose", "haemoglobin", "cholesterol"]
        for field in numeric_fields:
            if field in attrs and attrs[field] is None:
                raise serializers.ValidationError({field: "This field must be numeric."})
            if field in attrs and attrs[field] < 0:
                raise serializers.ValidationError({field: "Value cannot be negative."})
        return attrs

    def _with_prediction(self, validated_data):
        glucose = validated_data.get("glucose", getattr(self.instance, "glucose", None))
        haemoglobin = validated_data.get(
            "haemoglobin", getattr(self.instance, "haemoglobin", None)
        )
        cholesterol = validated_data.get(
            "cholesterol", getattr(self.instance, "cholesterol", None)
        )
        validated_data["remarks"] = predict_health_risk(glucose, haemoglobin, cholesterol)
        return validated_data

    def create(self, validated_data):
        return super().create(self._with_prediction(validated_data))

    def update(self, instance, validated_data):
        self.instance = instance
        return super().update(instance, self._with_prediction(validated_data))
