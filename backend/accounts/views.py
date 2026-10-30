from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response


from .serializers import RegisterSerializer


@api_view(["POST"])
@permission_classes([AllowAny])
def register(request):
    serializer=RegisterSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    student=serializer.save()
    return Response(
        {
        "message": "Registration successful",
        "admission_number": student.admission_number,
        "full_name": student.full_name,
        },
        status=status.HTTP_201_CREATED,
    )


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def me(request):
    user=request.user
    student=getattr(user, "student", None)
    return Response({
        "username":user.username,
        "full_name":student.full_name if student else user.username,
        "is_student": student is not None,
    })