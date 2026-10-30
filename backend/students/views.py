from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from .serializers import StudentProfileSerializer

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def profile(request):
    student=getattr(request.user, "student", None)
    if student is None:
        return Response(
            {"detail":"No student profile found for this account"}, 
                        status=status.HTTP_404_NOT_FOUND,
                        )
    serializer=StudentProfileSerializer(student)
    return Response(serializer.data)
