"""60 秒倒计时前端页面 —— Python 后端服务。

使用 Flask 提供前端静态页面，并附带一个健康检查接口。
运行方式：
    pip install -r requirements.txt
    python app.py
"""
import os

from flask import Flask, jsonify, send_from_directory

FRONTEND_DIR = os.path.join(
    os.path.dirname(os.path.abspath(__file__)), "..", "frontend"
)

app = Flask(__name__, static_folder=FRONTEND_DIR)


@app.route("/")
def index():
    return send_from_directory(FRONTEND_DIR, "index.html")


@app.route("/<path:filename>")
def static_files(filename):
    return send_from_directory(FRONTEND_DIR, filename)


@app.route("/api/health")
def health():
    return jsonify(status="ok", service="countdown-timer")


if __name__ == "__main__":
    debug = os.environ.get("FLASK_DEBUG", "0") == "1"
    app.run(host="0.0.0.0", port=5000, debug=debug)
