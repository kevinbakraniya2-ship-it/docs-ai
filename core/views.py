from django.conf import settings
from django.shortcuts import render


DEFAULT_SPLINE_SCENE_URL = (
    "https://prod.spline.design/6WEdSojnoV3-tfx1/scene.splinecode"
)


def home(request):
    """Show the Docs AI starting page."""
    return render(
        request,
        "core/home.html",
        {
            "spline_scene_url": getattr(
                settings,
                "SPLINE_SCENE_URL",
                DEFAULT_SPLINE_SCENE_URL,
            )
        },
    )
