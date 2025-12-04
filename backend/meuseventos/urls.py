from django.contrib import admin
from django.urls import include, path
from rest_framework import routers
from django.conf import settings
from django.conf.urls.static import static

from eventos.views import (
    EventoViewSet,
    IngressoViewSet,
    RegisterView,
    LoginView,
    LocalViewSet,
    CategoriaViewSet,
    CompraViewSet,
)

router = routers.DefaultRouter()
router.register(r"eventos", EventoViewSet)
router.register(r"ingressos", IngressoViewSet)
router.register(r"locais", LocalViewSet)
router.register(r"categorias", CategoriaViewSet)
router.register(r"compras", CompraViewSet)

urlpatterns = [
    path("admin/", admin.site.urls),

    # endpoint de cadastro de usuário comum
    path("api/register/", RegisterView.as_view(), name="api-register"),

    # endpoint de login
    path("api/login/", LoginView.as_view(), name="api-login"),  # ⬅ NOVO

    # endpoints do router (eventos, ingressos, etc.)
    path("api/", include(router.urls)),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)