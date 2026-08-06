import os
from flask import request, jsonify
from config import app, db
from models import Project

@app.route("/projects", methods=["GET"])
def get_projects():
  projects = Project.query.all()
  json_projects = list(map(lambda x: x.to_json(), projects))
  return jsonify({"projects": json_projects})


if __name__ == "__main__":
  with app.app_context():
    db.create_all()

  port = int(os.environ.get("PORT", 5000))
  app.run(host="0.0.0.0", port=port, debug=True)