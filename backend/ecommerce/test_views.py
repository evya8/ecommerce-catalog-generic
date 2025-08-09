from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response


@api_view(['GET'])
@permission_classes([AllowAny])
def test_cors(request):
    """Simple endpoint to test CORS configuration"""
    return Response({
        'message': 'CORS is working!',
        'origin': request.META.get('HTTP_ORIGIN', 'No origin header'),
        'method': request.method,
        'headers': {
            'origin': request.META.get('HTTP_ORIGIN'),
            'host': request.META.get('HTTP_HOST'),
            'user_agent': request.META.get('HTTP_USER_AGENT'),
        }
    })


@csrf_exempt
@require_http_methods(["GET", "POST", "OPTIONS"])
def simple_test(request):
    """Even simpler test endpoint"""
    response = JsonResponse({
        'status': 'OK',
        'method': request.method,
        'message': 'Simple CORS test endpoint'
    })
    
    # Manually add CORS headers for debugging
    response['Access-Control-Allow-Origin'] = '*'
    response['Access-Control-Allow-Methods'] = 'GET, POST, OPTIONS'
    response['Access-Control-Allow-Headers'] = 'Content-Type, Authorization'
    
    return response
