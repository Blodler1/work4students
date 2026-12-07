from django.contrib import admin
from django.urls import path
from django.db import connection
from rest_framework.decorators import api_view
from rest_framework.response import Response

@api_view(['GET'])
def health_check(request):
    db_connected = False
    db_info = ""

    try:
        with connection.cursor() as cursor:
            cursor.execute("SELECT version();")
            db_info = cursor.fetchone()[0]
            db_connected = True
    except Exception as e:
        db_info = f"Brak połączenia z bazą: {str(e)}"

    return Response({
        "backend_connected": True,
        "backend_message": "Połaczenie z backendem działa poprawnie!",
        "db_connected": db_connected,
        "db_info": db_info
    })

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/health/', health_check),
]
