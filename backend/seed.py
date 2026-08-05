from config import app, db
from models import Project

with app.app_context():
  db.create_all()

  new_project = Project(
    title = "CSTrack", 
    description = "A real-time portfolio tracker for CS2 (Counter-Strike 2) skins. Users sign in with Steam, build a portfolio of their skins, and track live market value as prices fluctuate.", 
    tech_stack= "React, Next.js, React Native, TypeScript, AWS Amplify, AWS Cognito, AWS AppSync, GraphQL, REST, DynamoDB, Vercel", 
    github_url = "https://github.com/NathanTDo/cstrack-web"
    )

  db.session.add(new_project)
  db.session.commit()

  print("Seeded!")