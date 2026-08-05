from config import app, db
from models import Project

# Single source of truth for all portfolio projects.
# To add a project: append a dict. To edit: change its fields.
# To remove: delete its dict. Then re-run: python seed.py
PROJECTS = [
    {
        "title": "CSTrack",
        "description": "A real-time portfolio tracker for CS2 (Counter-Strike 2) skins. Users sign in with Steam, build a portfolio of their skins, and track live market value as prices fluctuate.",
        "tech_stack": "React, Next.js, TypeScript, AWS Amplify, AWS Cognito, AWS AppSync, GraphQL, REST, DynamoDB, Vercel",
        "github_url": "https://github.com/NathanTDo/cstrack-web",
        "demo_url": "",
        "image_url": "",
    },
    {
        "title": "Swol",
        "description": "Full-stack, cross-platform mobile fitness app that uses OpenAI's GPT-4 to generate personalized workout splits, meal plans, and calorie tracking based on user's fitness level, dietary restrictions, and goals.",
        "tech_stack": "React Native, TypeScript, Supabase, Expo, PostgreSQL",
        "github_url": "https://github.com/NathanTDo/swol",
        "demo_url": "",
        "image_url": "",
    },
]

with app.app_context():
    db.create_all()

    # Clear existing rows so re-running always produces a clean, exact set.
    Project.query.delete()

    for data in PROJECTS:
        db.session.add(Project(**data))

    db.session.commit()
    print(f"Seeded {len(PROJECTS)} projects!")
