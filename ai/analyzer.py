import sys
import os
import json
import PyPDF2
import spacy
from spacy.matcher import PhraseMatcher

# Load NLP model
try:
    nlp = spacy.load("en_core_web_sm")
except:
    import os
    os.system("python -m spacy download en_core_web_sm")
    nlp = spacy.load("en_core_web_sm")

SKILLS_DB = [
    "Python", "JavaScript", "React", "Node.js", "MongoDB", "Express", 
    "Java", "C++", "HTML", "CSS", "SQL", "Machine Learning", "NLP",
    "Data Analysis", "Docker", "AWS", "Git", "TypeScript", "Next.js"
]

def extract_text_from_pdf(file_path):
    text = ""
    with open(file_path, "rb") as f:
        reader = PyPDF2.PdfReader(f)
        for page in reader.pages:
            text += page.extract_text()
    return text

def extract_skills(text):
    doc = nlp(text.lower())
    matcher = PhraseMatcher(nlp.vocab)
    patterns = [nlp.make_doc(skill.lower()) for skill in SKILLS_DB]
    matcher.add("SKILLS", patterns)
    
    matches = matcher(doc)
    skills = set()
    for match_id, start, end in matches:
        skills.add(doc[start:end].text.title())
    
    return list(skills)

def calculate_score(skills):
    # Simple scoring logic: 10 points per skill, max 100
    score = min(len(skills) * 10, 100)
    return score

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print(json.dumps({"error": "No file path provided"}))
        sys.exit(1)

    file_path = sys.argv[1]
    if not os.path.exists(file_path):
        print(json.dumps({"error": "File not found"}))
        sys.exit(1)

    try:
        text = extract_text_from_pdf(file_path)
        skills = extract_skills(text)
        score = calculate_score(skills)
        
        results = {
            "skills": skills,
            "score": score,
            "text_preview": text[:200]
        }
        print(json.dumps(results))
    except Exception as e:
        print(json.dumps({"error": str(e)}))
        sys.exit(1)
