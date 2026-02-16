from transformers import pipeline, AutoTokenizer, AutoModelForSeq2SeqLM
import torch
import traceback

print(f"Torch version: {torch.__version__}")

print("\n--- Test 1: Pipeline with specific model ---")
try:
    summarizer = pipeline("summarization", model="sshleifer/distilbart-cnn-12-6", revision="a4f8f3e")
    print("Success: Pipeline loaded.")
except Exception as e:
    print(f"Failed: {e}")
    # traceback.print_exc()

print("\n--- Test 2: Pipeline with framework='pt' ---")
try:
    summarizer = pipeline("summarization", model="sshleifer/distilbart-cnn-12-6", revision="a4f8f3e", framework="pt")
    print("Success: Pipeline with framework='pt' loaded.")
except Exception as e:
    print(f"Failed: {e}")

print("\n--- Test 3: Direct Model Loading ---")
try:
    model_name = "sshleifer/distilbart-cnn-12-6"
    tokenizer = AutoTokenizer.from_pretrained(model_name, revision="a4f8f3e")
    model = AutoModelForSeq2SeqLM.from_pretrained(model_name, revision="a4f8f3e")
    print("Success: Direct model loading worked.")
    
    # Try creating pipeline from loaded model
    summarizer = pipeline("summarization", model=model, tokenizer=tokenizer)
    print("Success: Pipeline created from loaded model.")
except Exception as e:
    print(f"Failed: {e}")
    traceback.print_exc()
