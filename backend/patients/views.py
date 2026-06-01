from django.db.models import Count, Q
from rest_framework import filters, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from .models import Patient
from .serializers import PatientSerializer


class PatientViewSet(viewsets.ModelViewSet):
    serializer_class = PatientSerializer
    queryset = Patient.objects.all()
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ["full_name", "email"]
    ordering_fields = ["created_at", "updated_at", "full_name"]
    ordering = ["-created_at"]

    @action(detail=False, methods=["get"])
    def stats(self, request):
        total = Patient.objects.count()
        healthy = Patient.objects.filter(remarks="Healthy").count()
        at_risk = Patient.objects.exclude(remarks="Healthy").count()
        risk_distribution = (
            Patient.objects.values("remarks").annotate(count=Count("id")).order_by("remarks")
        )
        recent_patients = PatientSerializer(Patient.objects.all()[:5], many=True).data
        critical = Patient.objects.filter(
            Q(remarks="Needs Medical Consultation") | Q(remarks__icontains="Risk")
        ).count()

        return Response(
            {
                "total_patients": total,
                "healthy_patients": healthy,
                "at_risk_patients": at_risk,
                "critical_patients": critical,
                "risk_distribution": list(risk_distribution),
                "recent_patients": recent_patients,
            }
        )
