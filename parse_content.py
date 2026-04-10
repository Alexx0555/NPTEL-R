import re
import json

def parse_content(input_path, output_path):
    with open(input_path, 'r', encoding='utf-8') as f:
        lines = f.readlines()

    all_questions = []
    current_q = None
    current_o_key = None
    state = 'SEARCHING' # SEARCHING, QUESTION, OPTIONS
    
    for line in lines:
        text = line.strip()
        if not text:
            continue
            
        # Check for Answer
        ans_match = re.match(r'(?i)^(?:correct\s*answer|correct|answer)[\s:]*([a-e])', text)
        if ans_match and current_q:
            current_q['correct'] = ans_match.group(1).lower()
            all_questions.append(current_q)
            current_q = None
            current_o_key = None
            state = 'SEARCHING'
            continue
            
        # Check for Question Start
        q_start = re.match(r'^(\d+)\.\s*(.*)', text)
        if q_start:
            if current_q: # In case previous question didn't have an answer label or got swallowed
                pass
            current_q = {
                'id': int(q_start.group(1)),
                'question': q_start.group(2) + ' ',
                'options': {},
                'correct': ''
            }
            state = 'QUESTION'
            continue
            
        # Check for Option Start
        opt_match = re.match(r'^([a-eA-E])[)\.]\s*(.*)', text)
        if opt_match and current_q:
            state = 'OPTIONS'
            current_o_key = opt_match.group(1).lower()
            current_q['options'][current_o_key] = opt_match.group(2) + ' '
            continue
            
        # If continuing a line
        if state == 'QUESTION' and current_q:
            current_q['question'] += text + ' '
        elif state == 'OPTIONS' and current_q and current_o_key:
            current_q['options'][current_o_key] += text + ' '

    # Polish outputs
    for i, q in enumerate(all_questions):
        q['assignment'] = (i // 10) + 1
        q['id'] = i + 1 # force linear ID mapping
        q['question'] = q['question'].strip()
        for k in q['options']:
            q['options'][k] = q['options'][k].strip()

    print(f"Found {len(all_questions)} questions.")
    
    js_content = f"const questionsData = {json.dumps(all_questions, indent=2)};"
    with open(output_path, 'w', encoding='utf-8') as f:
        f.write(js_content)
        
    print(f"Successfully wrote {len(all_questions)} to {output_path}")

if __name__ == "__main__":
    parse_content("d:/nptel r/content.txt", "d:/nptel r/questions.js")
