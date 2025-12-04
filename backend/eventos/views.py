# backend/eventos/views.py

from django.shortcuts import render, get_object_or_404, redirect
from django.db import transaction
from django.contrib import messages
from django.contrib.auth import authenticate, login  # ⬅ novo
from django.contrib.auth.decorators import login_required

from rest_framework import viewsets, filters, status, permissions
from rest_framework.decorators import action
from rest_framework.views import APIView
from rest_framework.response import Response

from .models import Evento, Ingresso, Compra, Local, Categoria
from .forms import EventoForm, IngressoFormSet
from .serializers import (
    EventoSerializer,
    IngressoSerializer,
    RegisterSerializer,
    LocalSerializer,
    CategoriaSerializer,
    CompraSerializer
)


# ====================== VIEWS TRADICIONAIS (HTML) ======================

def lista_eventos(request):
    eventos = Evento.objects.all().order_by("data_evento")
    context = {
        "eventos": eventos,
    }
    return render(request, "client/lista_eventos.html", context)


def detalhe_evento(request, pk):
    evento = get_object_or_404(Evento, pk=pk)
    context = {
        "evento": evento,
    }
    return render(request, "client/detalhe_evento.html", context)


@login_required
def comprar_ingresso(request, ingresso_pk):
    ingresso = get_object_or_404(Ingresso, pk=ingresso_pk)

    if request.method == "POST":
        try:
            quantidade = int(request.POST.get("quantidade", 0))
        except ValueError:
            messages.error(request, "Quantidade inválida.")
            return redirect("detalhe_evento", pk=ingresso.evento.pk)

        if quantidade <= 0:
            messages.error(request, "A quantidade deve ser maior que zero.")
            return redirect("detalhe_evento", pk=ingresso.evento.pk)

        try:
            with transaction.atomic():
                ingresso_para_atualizar = (
                    Ingresso.objects.select_for_update().get(pk=ingresso_pk)
                )

                if ingresso_para_atualizar.quantidade_disponivel < quantidade:
                    messages.error(
                        request,
                        "Estoque insuficiente para a quantidade solicitada.",
                    )
                    return redirect("detalhe_evento", pk=ingresso.evento.pk)

                preco_unitario = ingresso_para_atualizar.preco
                valor_total = preco_unitario * quantidade

                Compra.objects.create(
                    usuario=request.user,
                    ingresso=ingresso_para_atualizar,
                    quantidade=quantidade,
                    valor_total=valor_total,
                    status="paga",
                )

                ingresso_para_atualizar.quantidade_disponivel -= quantidade
                ingresso_para_atualizar.save()

                messages.success(
                    request,
                    f"Compra de {quantidade}x {ingresso.tipo.capitalize()} concluída! "
                    f"Total: R${valor_total:.2f}",
                )
                return redirect("detalhe_evento", pk=ingresso.evento.pk)

        except Exception:
            messages.error(
                request,
                "Erro interno ao processar a compra. Tente novamente.",
            )
            return redirect("detalhe_evento", pk=ingresso.evento.pk)

    return redirect("detalhe_evento", pk=ingresso.evento.pk)


# ====================== API (DRF) ======================


class EventoViewSet(viewsets.ModelViewSet):
    queryset = Evento.objects.all()
    serializer_class = EventoSerializer
    filter_backends = [filters.SearchFilter]
    search_fields = ["titulo", "descricao", "categoria__nome", "local__nome"]

    @action(detail=True, methods=["get"])
    def ingressos(self, request, pk=None):
        evento = self.get_object()
        ingressos = evento.ingressos.all()
        serializer = IngressoSerializer(ingressos, many=True)
        return Response(serializer.data)

    @action(detail=True, methods=["post"])
    def add_ingresso(self, request, pk=None):
        evento = self.get_object()
        data = request.data.copy()
        data["evento"] = evento.id  # vincula o ingresso a este evento
        serializer = IngressoSerializer(data=data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
class IngressoViewSet(viewsets.ModelViewSet):
    queryset = Ingresso.objects.all()
    serializer_class = IngressoSerializer
    
class LocalViewSet(viewsets.ModelViewSet):
    queryset = Local.objects.all()
    serializer_class = LocalSerializer


class CategoriaViewSet(viewsets.ModelViewSet):
    queryset = Categoria.objects.all()
    serializer_class = CategoriaSerializer


class LoginView(APIView):
    """
    Endpoint simples de login.

    URL: POST /api/login/
    BODY:
    {
        "username": "seu_usuario",
        "password": "sua_senha"
    }
    """

    permission_classes = [permissions.AllowAny]
    authentication_classes = []  # desativa CSRF para este endpoint chamado via React

    def post(self, request):
        username = request.data.get("username")
        password = request.data.get("password")

        if not username or not password:
            return Response(
                {"detail": "Usuário e senha são obrigatórios."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        user = authenticate(request, username=username, password=password)

        if user is None:
            return Response(
                {"detail": "Usuário ou senha inválidos."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        # Se quiser usar sessão do Django
        login(request, user)

        # 👇 AQUI devolvemos se ele é admin ou não
        return Response(
            {
                "detail": "Login realizado com sucesso.",
                "username": user.username,
                "is_admin": user.is_staff or user.is_superuser,
            },
            status=status.HTTP_200_OK,
        )
    
class RegisterView(APIView):
    """
    Endpoint para cadastro de usuário comum (não administrador).

    URL: POST /api/register/
    BODY:
    {
        "username": "usuario",
        "email": "email@teste.com",
        "password": "senha"
    }
    """

    permission_classes = [permissions.AllowAny]

    def post(self, request):
        serializer = RegisterSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(
                {"detail": "Conta criada com sucesso. Você já pode fazer login."},
                status=status.HTTP_201_CREATED,
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
from django.contrib.auth.models import User
from rest_framework.permissions import AllowAny


class CompraViewSet(viewsets.ModelViewSet):
    queryset = Compra.objects.all()
    serializer_class = CompraSerializer
    permission_classes = [AllowAny]

    def create(self, request, *args, **kwargs):
        ingresso_id = request.data.get("ingresso")
        quantidade = int(request.data.get("quantidade", 1))

        if quantidade <= 0:
            return Response(
                {"detail": "Quantidade deve ser maior que zero."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        try:
            ingresso = Ingresso.objects.select_for_update().get(id=ingresso_id)
        except Ingresso.DoesNotExist:
            return Response(
                {"detail": "Ingresso não encontrado."},
                status=status.HTTP_404_NOT_FOUND,
            )

        if ingresso.quantidade_disponivel < quantidade:
            return Response(
                {"detail": "Estoque insuficiente."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        valor_total = ingresso.preco * quantidade

        with transaction.atomic():
            ingresso.quantidade_disponivel -= quantidade
            ingresso.save()

            usuario = request.user if request.user.is_authenticated else User.objects.first()

            compra = Compra.objects.create(
                usuario=usuario,
                ingresso=ingresso,
                quantidade=quantidade,
                valor_total=valor_total,
                status="paga",
            )

        serializer = self.get_serializer(compra)
        return Response(serializer.data, status=status.HTTP_201_CREATED)
