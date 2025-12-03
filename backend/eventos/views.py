# eventos/views.py
from django.shortcuts import render, get_object_or_404, redirect
from .models import Evento, Ingresso, Compra, Local, Categoria
from .forms import EventoForm, IngressoFormSet
from django.db import transaction
from django.contrib import messages
from django.contrib.auth.decorators import login_required
from rest_framework import viewsets, filters
from rest_framework.decorators import action
from rest_framework.response import Response
from .serializers import EventoSerializer, IngressoSerializer

def lista_eventos(request):
    eventos = Evento.objects.all().order_by('data_evento')
    context = {
        'eventos': eventos
    }
    return render(request, 'client/lista_eventos.html', context)

def detalhe_evento(request, pk):
    evento = get_object_or_404(Evento, pk=pk) 
    context = {
        'evento': evento
    }
    return render(request, 'client/detalhe_evento.html', context)

@login_required
def comprar_ingresso(request, ingresso_pk):
    ingresso = get_object_or_404(Ingresso, pk=ingresso_pk)
    
    if request.method == 'POST':
        try:
            quantidade = int(request.POST.get('quantidade', 0))
        except ValueError:
            messages.error(request, 'Quantidade inválida.')
            return redirect('detalhe_evento', pk=ingresso.evento.pk)

        if quantidade <= 0:
            messages.error(request, 'A quantidade deve ser maior que zero.')
            return redirect('detalhe_evento', pk=ingresso.evento.pk)

        try:
            with transaction.atomic():
                ingresso_para_atualizar = Ingresso.objects.select_for_update().get(pk=ingresso_pk)
                
                if ingresso_para_atualizar.quantidade_disponivel < quantidade:
                    messages.error(request, 'Estoque insuficiente para a quantidade solicitada.')
                    return redirect('detalhe_evento', pk=ingresso.evento.pk)

                preco_unitario = ingresso_para_atualizar.preco
                valor_total = preco_unitario * quantidade

                Compra.objects.create(
                    usuario=request.user,
                    ingresso=ingresso_para_atualizar,
                    quantidade=quantidade,
                    valor_total=valor_total,
                    status='paga'
                )

                ingresso_para_atualizar.quantidade_disponivel -= quantidade
                ingresso_para_atualizar.save()

                messages.success(request, f'Compra de {quantidade}x {ingresso.tipo.capitalize()} concluída! Total: R${valor_total:.2f}')
                return redirect('detalhe_evento', pk=ingresso.evento.pk)
        
        except Exception as e:
            messages.error(request, f'Erro interno ao processar a compra. Tente novamente.')
            return redirect('detalhe_evento', pk=ingresso.evento.pk)
    
    return redirect('detalhe_evento', pk=ingresso.evento.pk)

class EventoViewSet(viewsets.ModelViewSet):
    queryset = Evento.objects.all()
    serializer_class = EventoSerializer
    filter_backends = [filters.SearchFilter]
    search_fields = ['titulo', 'descricao', 'categoria__nome', 'local__nome']

    @action(detail=True, methods=['get'])
    def ingressos(self, request, pk=None):
        evento = self.get_object()
        ingressos = evento.ingressos.all()
        serializer = IngressoSerializer(ingressos, many=True)
        return Response(serializer.data)

class IngressoViewSet(viewsets.ModelViewSet):
    queryset = Ingresso.objects.all()
    serializer_class = IngressoSerializer

    @action(detail=True, methods=['post'])
    def add_ingresso(self, request, pk=None):
        evento = self.get_object()
        data = request.data.copy()
        data["evento"] = evento.id
        serializer = IngressoSerializer(data=data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=201)
        return Response(serializer.errors, status=400)