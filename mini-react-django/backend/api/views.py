import json
from django.http import JsonResponse
from .models import Todo
from django.views.decorators.csrf import csrf_exempt


@csrf_exempt
def todos(request):

    # GET → lấy danh sách
    if request.method == "GET":
        data = list(Todo.objects.values())
        return JsonResponse(data, safe=False)

    # POST → thêm todo
    if request.method == "POST":
        body = json.loads(request.body)
        todo = Todo.objects.create(
            title=body["title"]
        )
        return JsonResponse({"id": todo.id, "title": todo.title})