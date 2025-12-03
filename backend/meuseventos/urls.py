from django.contrib import admin
from django.urls import include, path
from rest_framework import routers
from eventos.views import EventoViewSet, IngressoViewSet

router = routers.DefaultRouter()
router.register(r'eventos', EventoViewSet)
router.register(r'ingressos', IngressoViewSet)

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include(router.urls)),
]
