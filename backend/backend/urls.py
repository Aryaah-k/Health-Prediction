from django.contrib import admin
from django.urls import include, path
from django.views.decorators.cache import never_cache
from django.views.generic import RedirectView

urlpatterns = [
    path("", never_cache(RedirectView.as_view(url="/api/patients/", permanent=False))),
    path("admin/", admin.site.urls),
    path("api/", include("patients.urls")),
]
