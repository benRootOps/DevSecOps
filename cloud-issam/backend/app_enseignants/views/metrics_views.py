# ton_app/views/metrics_views.py
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from prometheus_client import generate_latest, CONTENT_TYPE_LATEST, REGISTRY
from django.http import HttpResponse
from ..metrics import frontend_histogram, frontend_counter, TIME_METRICS

class FrontendMetricsView(APIView):
    permission_classes = [AllowAny]
    authentication_classes = []

    def post(self, request):
        name = request.data.get('name')
        value = request.data.get('value', 1)
        page = request.data.get('page', '')
        endpoint = request.data.get('endpoint', '')
        status = str(request.data.get('status', ''))

        if name in TIME_METRICS:
            frontend_histogram.labels(metric=name, page=page, endpoint=endpoint).observe(value / 1000)
        else:
            frontend_counter.labels(metric=name, page=page, endpoint=endpoint, status=status).inc(value or 1)

        return Response({'success': True})

class PrometheusMetricsView(APIView):
    permission_classes = [AllowAny]
    authentication_classes = []

    def get(self, request):
        data = generate_latest(REGISTRY)
        return HttpResponse(data, content_type=CONTENT_TYPE_LATEST)