import ollama

response = ollama.chat(
    model='gemma3:latest',
    messages=[
        {
            'role': 'user',
            'content': 'What is diabetes?'
        }
    ]
)

print(response['message']['content'])