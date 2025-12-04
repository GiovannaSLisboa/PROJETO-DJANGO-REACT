# backend/eventos/serializers.py

from rest_framework import serializers
from django.contrib.auth.models import User

from .models import Evento, Ingresso, Local, Categoria, Compra

class CompraSerializer(serializers.ModelSerializer):
    class Meta:
        model = Compra
        fields = "__all__"
        read_only_fields = ["usuario", "valor_total", "data_compra", "status"]

class CategoriaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Categoria
        fields = "__all__"

class LocalSerializer(serializers.ModelSerializer):
    class Meta:
        model = Local
        fields = "__all__"

class EventoSerializer(serializers.ModelSerializer):
    local_nome = serializers.CharField(source="local.nome", read_only=True)
    categoria_nome = serializers.CharField(source="categoria.nome", read_only=True)

    class Meta:
        model = Evento
        fields = "__all__"


class IngressoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Ingresso
        fields = "__all__"


# --- CADASTRO DE USUÁRIO COMUM (NÃO ADMIN) ---
class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=6)

    class Meta:
        model = User
        fields = ["username", "email", "password"]

    def validate_username(self, value):
        if User.objects.filter(username=value).exists():
            raise serializers.ValidationError("Já existe um usuário com esse nome.")
        return value

    def validate_email(self, value):
        if value and User.objects.filter(email=value).exists():
            raise serializers.ValidationError("Já existe um usuário com esse e-mail.")
        return value

    def create(self, validated_data):
        user = User(
            username=validated_data["username"],
            email=validated_data.get("email", ""),
            is_staff=False,       # NÃO administrador
            is_superuser=False,   # NÃO superuser
        )
        user.set_password(validated_data["password"])  # senha criptografada
        user.save()
        return user
