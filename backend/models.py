from config import db

class Project(db.Model):
  id = db.Column(db.Integer, primary_key=True)
  title = db.Column(db.String(80), nullable=False)
  description = db.Column(db.String(200), nullable=False)
  tech_stack = db.Column(db.String(200), nullable=True)
  github_url = db.Column(db.String(80), nullable=True)
  demo_url = db.Column(db.String(80), nullable=True)
  image_url = db.Column(db.String(80), nullable=True)

  def to_json(self):
    return {
      "id": self.id,
      "title": self.title,
      "description": self.description,
      "techStack": self.tech_stack,
      "githubUrl": self.github_url,
      "demoUrl": self.demo_url,
      "imageUrl": self.image_url
    }