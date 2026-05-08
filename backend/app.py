from flask import Flask, request, send_file
from flask_cors import CORS
import requests
import numpy as np
from PIL import Image
from io import BytesIO

app = Flask(__name__)
CORS(app)


# Log every incoming request
@app.before_request
def log_request():
    print("Incoming request:", request.method, request.path)


# Bicubic Upscaling Endpoint
@app.route("/bicubic", methods=["POST"])
def bicubic_image():

    if "image" not in request.files:
        return {"error": "No image uploaded"}, 400

    file = request.files["image"]
    scale = int(request.form.get("scale", 2))

    print("File:", file.filename)
    print("Scale:", scale)

    img = Image.open(file.stream)

    width, height = img.size

    new_width = width * scale
    new_height = height * scale

    resized_img = img.resize((new_width, new_height), Image.BICUBIC)

    img_io = BytesIO()
    resized_img.save(img_io, format="PNG")
    img_io.seek(0)

    return send_file(img_io, mimetype="image/png")


# SWIFT Model Endpoint
@app.route("/swift", methods=["POST"])
def swift_image():

    if "image" not in request.files:
        return {"error": "No image uploaded"}, 400

    file = request.files["image"]
    scale = request.form.get("scale", 2)

    print("File:", file.filename)
    print("Scale:", scale)

    # Payload format similar to your original script
    files = {
        "data": file.read(),
        "scale": str(scale)
    }

    try:
        res = requests.post(
            "http://127.0.0.1:8080/predictions/swift",
            files=files
        )

        # DEBUG logs
        print("Swift API status:", res.status_code)
        print("Swift API response:", res.text[:300])

        if res.status_code != 200:
            return {"error": "Swift API failed", "details": res.text}, 500

        return_obj = res.json()

        key = list(return_obj.keys())[0]
        arr = np.array(return_obj[key], dtype=np.uint8)

        img = Image.fromarray(arr)

        img_io = BytesIO()
        img.save(img_io, format="PNG")
        img_io.seek(0)

        return send_file(img_io, mimetype="image/png")

    except Exception as e:
        print("Error calling Swift API:", str(e))
        return {"error": "Internal server error"}, 500


if __name__ == "__main__":
    app.run(debug=True, host="0.0.0.0", port=8000)