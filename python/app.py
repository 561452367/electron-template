from flask import Flask

from api.routes import register_routes
from config import HOST, PORT
from db.database import init_db


def create_app() -> Flask:
    init_db()
    app = Flask(__name__)
    register_routes(app)
    return app


if __name__ == "__main__":
    create_app().run(host=HOST, port=PORT)
