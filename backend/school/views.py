from rest_framework import status
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny


from .models import SchoolInfo
from .serializers import SchoolInfoSerializer



@api_view(['GET'])
def hello(request):
    return Response({"message": "Hello from the django backend!"})


@api_view(['GET'])
@permission_classes([AllowAny])
def school_public(request):
    school=SchoolInfo.objects.first()
    if school is None:
        return Response(
        {"message": "School information is not available"},
        status=status.HTTP_404_NOT_FOUND,
    )
    serializer=SchoolInfoSerializer(school)
    return Response(serializer.data)