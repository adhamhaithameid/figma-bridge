exec(open('gen-shared.py').read())
F = open('f8b-template.txt').read()
js("f8b-more.js", F, DATA)
