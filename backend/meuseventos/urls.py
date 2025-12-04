from django.contrib import admin
from django.urls import include, path
from rest_framework import routers

from eventos.views import (
    EventoViewSet,
    IngressoViewSet,
    RegisterView,
    LoginView,   # ⬅ agora importa de verdade
)


router = routers.DefaultRouter()
router.register(r"eventos", EventoViewSet)
router.register(r"ingressos", IngressoViewSet)

urlpatterns = [
    path("admin/", admin.site.urls),

    # endpoint de cadastro de usuário comum
    path("api/register/", RegisterView.as_view(), name="api-register"),

    # endpoint de login
    path("api/login/", LoginView.as_view(), name="api-login"),  # ⬅ NOVO

    # endpoints do router (eventos, ingressos, etc.)
    path("api/", include(router.urls)),
]

