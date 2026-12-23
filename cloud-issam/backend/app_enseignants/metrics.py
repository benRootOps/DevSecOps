# ton_app/metrics.py
from prometheus_client import Histogram, Counter

frontend_histogram = Histogram(
    'frontend_metric_seconds',
    'Toutes les metriques temps Frontend',
    ['metric', 'page', 'endpoint']
)

frontend_counter = Counter(
    'frontend_metric_total',
    'Toutes les metriques compteur Frontend',
    ['metric', 'page', 'endpoint', 'status']
)

TIME_METRICS = ['lcp','page_load_time','ttfb','dom_ready','inp','api_latency','time_on_page']